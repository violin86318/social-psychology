import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, CheckCircle2, Circle, PenTool, Focus, RefreshCcw } from 'lucide-react';

const Flashcard = ({ front, back }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="relative w-64 h-80 cursor-pointer [perspective:1000px] group"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className="w-full h-full relative [transform-style:preserve-3d] transition-shadow shadow-md hover:shadow-xl rounded-2xl"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            >
                {/* Front */}
                <div className="absolute w-full h-full [backface-visibility:hidden] bg-card border-2 border-border rounded-2xl p-6 flex flex-col justify-center items-center text-center">
                    <Focus size={32} className="text-secondary/30 mb-4" />
                    <h3 className="text-2xl font-bold font-sans text-primary mb-2">基本归因错误</h3>
                    <p className="text-sm font-mono text-secondary">Fundamental Attribution Error</p>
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
                            <p className="text-primary font-serif text-[15px] leading-relaxed">我们在解释他人的行为时，低估环境影响和高估个人特质影响的倾向。</p>
                        </div>
                        <div className="bg-paper p-3 rounded-xl border border-border">
                            <div className="text-xs font-bold text-accent-purple uppercase mb-1">💡 费曼解释</div>
                            <p className="text-primary font-serif text-[14px] leading-relaxed">别人迟到你觉得他不守时（个人），你迟到你觉得是堵车（环境）。</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const ToolsView = () => {
    const chaptersArray = Array.from({ length: 15 }, (_, i) => i + 1);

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
                    {/* 9.2 费曼学习法模板 */}
                    <section className="bg-card border border-border p-6 sm:p-8 rounded-3xl shadow-sm h-full flex flex-col">
                        <h2 className="text-2xl font-bold font-sans text-primary flex items-center gap-2 mb-2">
                            <PenTool className="text-accent-purple" /> 费曼练习模板
                        </h2>
                        <p className="text-sm font-serif text-secondary mb-6 leading-relaxed">
                            试着用大白话写下你对概念的理解。如果你卡壳了，说明你需要回去重看啦！
                        </p>

                        <form className="space-y-4 flex-1" onSubmit={e => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-bold text-primary font-sans mb-1">概念名称</label>
                                <input type="text" placeholder="例如：认知失调..." className="w-full bg-paper border border-border focus:border-accent-purple rounded-xl py-2 px-4 outline-none font-serif text-[15px] shadow-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-primary font-sans mb-1">给10岁小孩听的解释</label>
                                <textarea rows="4" placeholder="大白话说就是..." className="w-full bg-paper border border-border focus:border-accent-purple rounded-xl py-2 px-4 outline-none font-serif text-[15px] resize-none shadow-sm"></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-primary font-sans mb-1">生活中的例子</label>
                                <textarea rows="2" placeholder="比如我上次..." className="w-full bg-paper border border-border focus:border-accent-purple rounded-xl py-2 px-4 outline-none font-serif text-[15px] resize-none shadow-sm"></textarea>
                            </div>

                            <button className="w-full bg-accent-purple hover:bg-accent-purple-dark text-white font-bold font-sans py-3 rounded-xl transition-colors shadow-sm mt-4">
                                生成我的词条 (演示)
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
                            <h2 className="text-2xl font-bold font-sans text-primary flex items-center gap-2 mb-2">
                                🃏 概念闪卡
                            </h2>
                            <p className="text-sm font-serif text-secondary leading-relaxed">
                                利用碎片时间随时复习核心概念。（点击下方卡片翻转）
                            </p>
                        </div>

                        <div className="z-10 pb-8 pt-4">
                            <Flashcard />
                        </div>

                        <div className="z-10 mt-auto flex gap-4 w-full px-8">
                            <button className="flex-1 py-2 bg-card hover:bg-muted border border-border text-secondary font-bold font-sans rounded-xl transition-colors text-sm">
                                &larr; 上一张
                            </button>
                            <button className="flex-1 py-2 bg-accent-blue/10 hover:bg-accent-blue border border-accent-blue/20 hover:border-transparent text-accent-blue hover:text-white font-bold font-sans rounded-xl transition-colors text-sm">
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
