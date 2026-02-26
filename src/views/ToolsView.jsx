import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, CheckCircle2, Circle, PenTool, Focus, RefreshCcw, Key, Save, Loader2 } from 'lucide-react';
import { dictionaryData } from '../data/mockDB';

const Flashcard = ({ card, onFlip, isFlipped }) => {
    if (!card) return null;

    return (
        <div
            className="relative w-64 h-80 cursor-pointer [perspective:1000px] group"
            onClick={onFlip}
        >
            <motion.div
                className="w-full h-full relative [transform-style:preserve-3d] transition-shadow shadow-md hover:shadow-xl rounded-2xl"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            >
                {/* Front */}
                <div className="absolute w-full h-full [backface-visibility:hidden] bg-card border-2 border-border rounded-2xl p-6 flex flex-col justify-center items-center text-center">
                    <Focus size={32} className="text-secondary/30 mb-4" />
                    <h3 className="text-2xl font-bold font-sans text-primary mb-2">{card.term}</h3>
                    <p className="text-sm font-mono text-secondary">{card.termEn}</p>
                    {card.chapter && (
                        <div className="mt-4 px-3 py-1 bg-accent-blue/10 text-accent-blue rounded-full text-xs font-bold">
                            {card.chapter}
                        </div>
                    )}
                    <div className="absolute bottom-6 text-xs text-secondary/60 flex items-center gap-1 font-sans font-bold uppercase tracking-wider">
                        点击翻转 <RefreshCcw size={12} />
                    </div>
                </div>

                {/* Back */}
                <div
                    className="absolute w-full h-full [backface-visibility:hidden] bg-accent-blue/5 border-2 border-accent-blue/20 rounded-2xl p-6 overflow-y-auto"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <div className="h-full flex flex-col justify-center text-left space-y-4">
                        <div>
                            <div className="text-xs font-bold text-accent-blue uppercase mb-1">标准定义</div>
                            <p className="text-primary font-serif text-[15px] leading-relaxed">{card.def}</p>
                        </div>
                        <div className="bg-paper p-3 rounded-xl border border-border">
                            <div className="text-xs font-bold text-accent-purple uppercase mb-1">💡 费曼解释</div>
                            <p className="text-primary font-serif text-[14px] leading-relaxed">{card.feynman}</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const ToolsView = () => {
    const chaptersArray = Array.from({ length: 15 }, (_, i) => i + 1);

    // --- Config State ---
    const [apiKey, setApiKey] = useState('');
    const [baseURL, setBaseURL] = useState('https://api.openai.com/v1');
    const [showConfig, setShowConfig] = useState(false);

    // --- Generator State ---
    const [termInput, setTermInput] = useState('');
    const [generatedResult, setGeneratedResult] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    // --- Flashcard State ---
    const [customCards, setCustomCards] = useState([]);
    const [allCards, setAllCards] = useState([...dictionaryData]);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    // Initial Load from LocalStorage
    useEffect(() => {
        const savedKey = localStorage.getItem('psych_api_key');
        const savedBaseURL = localStorage.getItem('psych_api_base');
        const savedCards = localStorage.getItem('psych_custom_cards');

        if (savedKey) setApiKey(savedKey);
        if (savedBaseURL) setBaseURL(savedBaseURL);

        if (savedCards) {
            try {
                const parsed = JSON.parse(savedCards);
                setCustomCards(parsed);
                setAllCards([...dictionaryData, ...parsed]);
            } catch (e) {
                console.error("Failed to parse custom cards", e);
            }
        }
    }, []);

    // Save Config
    const saveConfig = () => {
        localStorage.setItem('psych_api_key', apiKey);
        localStorage.setItem('psych_api_base', baseURL);
        setShowConfig(false);
    };

    // AI Generation Logic
    const generateFeynman = async () => {
        if (!termInput.trim()) {
            setErrorMsg("请输入想要生成的概念名称。");
            return;
        }
        if (!apiKey) {
            setErrorMsg("请先配置 API Key。");
            setShowConfig(true);
            return;
        }

        setIsGenerating(true);
        setErrorMsg('');
        setGeneratedResult(null);

        try {
            const url = `${baseURL.replace(/\/$/, '')}/chat/completions`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini', // Fallback default model that usually works if not overridden by the user's specific endpoint provider
                    messages: [
                        { role: 'system', content: '你是一位精通社会心理学的资深学者。你的任务是使用“费曼学习法”的精神，把复杂的心理学概念转换成极其通俗易懂的语言，并提供贴近日常生活的例子。请输出JSON格式：{"termEn": "英文翻译","def": "非常简短的标准学术定义","feynman": "给10岁小孩听的大白话解释，结合生活中的例子"}' },
                        { role: 'user', content: `请帮我解释这个概念：${termInput}` }
                    ],
                    response_format: { type: "json_object" },
                    temperature: 0.7
                })
            });

            if (!response.ok) {
                throw new Error(`API 请求失败 (${response.status})`);
            }

            const data = await response.json();
            const messageStr = data.choices[0].message.content;
            const parsed = JSON.parse(messageStr);

            setGeneratedResult({
                term: termInput,
                termEn: parsed.termEn || "",
                def: parsed.def || "",
                feynman: parsed.feynman || "",
                chapter: "我的费曼笔记"
            });

        } catch (err) {
            setErrorMsg(err.message || "生成失败，请检查网络和 API 配置。");
        } finally {
            setIsGenerating(false);
        }
    };

    // Save to custom flashcards
    const saveToFlashcards = () => {
        if (!generatedResult) return;

        const newCards = [...customCards, generatedResult];
        setCustomCards(newCards);
        setAllCards([...dictionaryData, ...newCards]);
        localStorage.setItem('psych_custom_cards', JSON.stringify(newCards));

        // Clear form to let them know it saved
        setGeneratedResult(null);
        setTermInput('');

        // Jump to the newly added card
        setCurrentCardIndex(dictionaryData.length + newCards.length - 1);
        setIsFlipped(false);
    };

    // Card navigation
    const nextCard = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentCardIndex((prev) => (prev + 1) % allCards.length);
        }, 150);
    };

    const prevCard = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentCardIndex((prev) => (prev - 1 + allCards.length) % allCards.length);
        }, 150);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10"
        >
            <div className="max-w-5xl mx-auto space-y-12">
                <header className="mb-10 pb-6 text-center space-y-4 border-b border-border">
                    <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex justify-center items-center gap-3">
                        <Wrench className="text-accent-purple" size={32} />
                        读书工具箱
                    </h1>
                    <p className="text-secondary font-serif max-w-2xl mx-auto">
                        好记性不如烂笔头。用科学的方法把这些知识吃透。
                    </p>
                </header>

                {/* 9.1 阅读进度追踪 */}
                <section className="bg-paper border border-border p-6 sm:p-8 rounded-3xl shadow-sm">
                    <h2 className="text-2xl font-bold font-sans text-primary flex items-center gap-2 mb-6">
                        📍 假装的阅读进度
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {chaptersArray.map((chap) => {
                            let statusClass = "bg-card border-border text-secondary";
                            let icon = <Circle size={14} className="opacity-40" />;

                            if (chap < 4) {
                                statusClass = "bg-accent-green/10 border-accent-green text-accent-green-dark";
                                icon = <CheckCircle2 size={14} className="text-accent-green" />;
                            } else if (chap === 4) {
                                statusClass = "bg-accent-blue/10 border-accent-blue text-accent-blue-dark font-bold";
                                icon = <span className="w-2.5 h-2.5 rounded-full bg-accent-blue animate-pulse"></span>;
                            }

                            return (
                                <div key={chap} className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${statusClass} shadow-sm transition-colors cursor-default`}>
                                    {icon}
                                    <span className="font-serif text-sm">第 {chap} 章</span>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* 9.2 AI 费曼学习法模板 */}
                    <section className="bg-card border border-border p-6 sm:p-8 rounded-3xl shadow-sm h-full flex flex-col">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-2xl font-bold font-sans text-primary flex items-center gap-2">
                                <PenTool className="text-accent-purple" /> 费曼生成器
                            </h2>
                            <button
                                onClick={() => setShowConfig(!showConfig)}
                                className="p-2 text-secondary hover:text-accent-blue bg-paper border border-border rounded-lg transition-colors"
                                title="配置大模型 API"
                            >
                                <Key size={16} />
                            </button>
                        </div>

                        <p className="text-sm font-serif text-secondary mb-6 leading-relaxed">
                            输入你想不通的概念，AI 老师自动用大白话和生活案例为你拆解。
                        </p>

                        <AnimatePresence>
                            {showConfig && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mb-6 bg-paper p-4 rounded-xl border border-border space-y-3 overflow-hidden"
                                >
                                    <h4 className="font-bold text-sm text-primary mb-2">大模型 API 配置 (仅保存在本地浏览器)</h4>
                                    <div>
                                        <label className="block text-xs text-secondary font-sans mb-1">Base URL</label>
                                        <input
                                            type="text"
                                            value={baseURL}
                                            onChange={(e) => setBaseURL(e.target.value)}
                                            className="w-full bg-card border border-border focus:border-accent-blue rounded-lg py-1.5 px-3 outline-none font-mono text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-secondary font-sans mb-1">API Key (Bearer)</label>
                                        <input
                                            type="password"
                                            value={apiKey}
                                            onChange={(e) => setApiKey(e.target.value)}
                                            className="w-full bg-card border border-border focus:border-accent-blue rounded-lg py-1.5 px-3 outline-none font-mono text-sm"
                                            placeholder="sk-..."
                                        />
                                    </div>
                                    <button
                                        onClick={saveConfig}
                                        className="w-full bg-accent-blue text-white text-sm font-bold py-2 rounded-lg mt-2 flex justify-center items-center gap-2"
                                    >
                                        <Save size={14} /> 保存配置
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form className="space-y-4 flex-1 flex flex-col" onSubmit={e => { e.preventDefault(); generateFeynman(); }}>
                            <div>
                                <label className="block text-sm font-bold text-primary font-sans mb-1">概念名称</label>
                                <input
                                    type="text"
                                    value={termInput}
                                    onChange={(e) => setTermInput(e.target.value)}
                                    placeholder="例如：认知失调..."
                                    className="w-full bg-paper border border-border focus:border-accent-purple rounded-xl py-2 px-4 outline-none font-serif text-[15px] shadow-sm"
                                />
                            </div>

                            {errorMsg && (
                                <div className="text-sm text-accent-red font-sans p-2 bg-accent-red/10 rounded-lg">
                                    {errorMsg}
                                </div>
                            )}

                            {generatedResult && (
                                <div className="flex-1 mt-4 space-y-3 animate-fade-in">
                                    <div className="p-4 bg-paper border border-border rounded-xl">
                                        <div className="text-xs font-bold text-accent-blue uppercase mb-1">标准定义</div>
                                        <p className="text-primary font-serif text-sm leading-relaxed">{generatedResult.def}</p>
                                    </div>
                                    <div className="p-4 bg-accent-purple/5 border border-accent-purple/20 rounded-xl">
                                        <div className="text-xs font-bold text-accent-purple uppercase mb-1">💡 费曼级解释与案例</div>
                                        <p className="text-primary font-serif text-sm leading-relaxed">{generatedResult.feynman}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={saveToFlashcards}
                                        className="w-full mt-2 bg-accent-green/10 hover:bg-accent-green text-accent-green-dark hover:text-white font-bold font-sans py-2.5 rounded-xl transition-colors border border-accent-green/20"
                                    >
                                        + 加入我的概念闪卡
                                    </button>
                                </div>
                            )}

                            {!generatedResult && (
                                <div className="flex-1"></div>
                            )}

                            <button
                                type="submit"
                                disabled={isGenerating || !termInput.trim()}
                                className="w-full bg-accent-purple hover:bg-accent-purple-dark text-white font-bold font-sans py-3 rounded-xl transition-colors shadow-sm mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isGenerating ? <><Loader2 className="animate-spin" size={18} /> 脑力全开生成中...</> : "一键生成费曼解析"}
                            </button>
                        </form>
                    </section>

                    {/* 9.3 闪卡复习 */}
                    <section className="bg-paper border border-border p-6 sm:p-8 rounded-3xl shadow-sm h-full overflow-hidden relative flex flex-col items-center justify-center">
                        {/* Background decoration */}
                        <div className="absolute right-0 bottom-0 text-accent-blue/5 transform translate-x-12 translate-y-12">
                            <RefreshCcw size={200} />
                        </div>

                        <div className="z-10 w-full mb-6">
                            <h2 className="text-2xl font-bold font-sans text-primary flex items-center justify-between mb-2">
                                <span className="flex items-center gap-2">🃏 概念闪卡库</span>
                                <span className="text-xs font-mono bg-accent-blue/10 text-accent-blue px-2 py-1 rounded-md">
                                    {currentCardIndex + 1} / {allCards.length}
                                </span>
                            </h2>
                            <p className="text-sm font-serif text-secondary leading-relaxed">
                                包含内置词典与你自定义的费曼笔记。（点击下方卡片翻转）
                            </p>
                        </div>

                        <div className="z-10 pb-8 pt-4">
                            <Flashcard
                                card={allCards[currentCardIndex]}
                                isFlipped={isFlipped}
                                onFlip={() => setIsFlipped(!isFlipped)}
                            />
                        </div>

                        <div className="z-10 mt-auto flex gap-4 w-full px-8">
                            <button
                                onClick={prevCard}
                                className="flex-1 py-2 bg-card hover:bg-muted border border-border text-secondary font-bold font-sans rounded-xl transition-colors text-sm"
                            >
                                &larr; 上一张
                            </button>
                            <button
                                onClick={nextCard}
                                className="flex-1 py-2 bg-accent-blue/10 hover:bg-accent-blue border border-accent-blue/20 hover:border-transparent text-accent-blue hover:text-white font-bold font-sans rounded-xl transition-colors text-sm"
                            >
                                下一张 &rarr;
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </motion.div>
    );
};

export default ToolsView;
