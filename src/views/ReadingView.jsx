import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Book, Target, AlertTriangle, Lightbulb, Beaker, MessageCircle, HelpCircle, CheckCircle, ChevronDown, AlignLeft } from 'lucide-react';
import { useAppContext } from '../AppContext';
import { chapterDataMap } from '../data/allChapters';
import clsx from 'clsx';

// Subcomponents for different content blocks
const FeynmanBlock = ({ title, content }) => (
    <div className="bg-accent-purple/5 border-l-4 border-accent-purple rounded-r-xl p-4 sm:p-5 my-4">
        <div className="flex items-center gap-2 mb-2 text-accent-purple font-bold font-sans">
            <Lightbulb size={20} />
            <span>费曼解释：{title}</span>
        </div>
        <p className="text-primary/90 text-[15px] sm:text-base leading-relaxed font-serif">
            {content}
        </p>
    </div>
);

const ConceptBlock = ({ name, nameEn, definition, feynman }) => (
    <div className="mb-8">
        <div className="flex items-baseline gap-2 mb-2">
            <span className="text-lg font-bold font-sans text-primary border-b-[3px] border-accent-blue/30 inline-block pb-0.5">
                📖 {name}
            </span>
            <span className="text-sm text-secondary font-mono italic">({nameEn})</span>
        </div>
        <div className="bg-paper border border-border rounded-xl p-4 sm:p-5 shadow-sm">
            <p className="text-primary font-serif font-medium leading-relaxed mb-4">
                {definition}
            </p>
            {feynman && <FeynmanBlock title={name} content={feynman} />}
        </div>
    </div>
);

const ConfusionTable = ({ comparisons }) => (
    <div className="my-8 border border-accent-red/20 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-accent-red/5 px-4 py-3 border-b border-accent-red/10 flex items-center gap-2 font-bold text-accent-red-dark">
            <AlertTriangle size={18} />易混淆概念辨析
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-primary">
                <thead>
                    <tr className="bg-card border-b border-border">
                        <th className="px-4 py-3 font-semibold w-1/4">概念 A</th>
                        <th className="px-4 py-3 font-semibold w-1/4">概念 B</th>
                        <th className="px-4 py-3 font-semibold w-1/2">核心区别</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border bg-paper">
                    {comparisons.map((item, idx) => (
                        <tr key={idx} className="hover:bg-card transition-colors">
                            <td className="px-4 py-3 font-medium text-accent-red-dark">{item.a}</td>
                            <td className="px-4 py-3 font-medium text-accent-blue-dark">{item.b}</td>
                            <td className="px-4 py-3 text-secondary leading-relaxed">{item.diff}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const ScenarioBubble = ({ title, text }) => (
    <div className="my-6 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-full bg-accent-orange/10 flex-shrink-0 flex items-center justify-center text-accent-orange text-xl shadow-sm border border-accent-orange/20">
            🎯
        </div>
        <div className="bg-accent-orange/5 border border-accent-orange/20 rounded-2xl rounded-tl-sm p-4 sm:p-5 relative flex-1 text-primary shadow-sm hover:shadow-md transition-shadow">
            {/* Small triangle for chat bubble effect */}
            <div className="absolute top-0 left-[-6px] w-3 h-3 bg-accent-orange/5 border-l border-t border-accent-orange/20 transform -rotate-45 translate-y-3"></div>
            <h4 className="font-bold text-accent-orange-dark mb-2 flex items-center gap-1 font-sans">生活中的例子：{title}</h4>
            <p className="text-[15px] leading-relaxed font-serif">{text}</p>
        </div>
    </div>
);

const QuizBlock = ({ questions }) => {
    const [showAnswers, setShowAnswers] = useState({});

    return (
        <div className="bg-card border border-border rounded-xl p-5 sm:p-6 my-8 shadow-sm">
            <h3 className="font-bold text-lg text-primary mb-4 flex items-center gap-2 font-sans">
                <HelpCircle className="text-accent-blue" />
                🤔 思考与检测
            </h3>
            <div className="space-y-6">
                {questions.map((q, qIdx) => {
                    const isRevealed = showAnswers[qIdx] !== undefined;
                    return (
                        <div key={qIdx} className="space-y-3">
                            <p className="font-medium text-primary leading-relaxed font-serif">
                                {qIdx + 1}. {q.q}
                            </p>
                            <div className="space-y-2">
                                {q.options.map((opt, optIdx) => {
                                    const isSelected = showAnswers[qIdx] === optIdx;
                                    const isCorrect = q.answer === optIdx;
                                    let btnClass = "w-full text-left px-4 py-3 rounded-lg border text-sm sm:text-base font-serif transition-colors ";

                                    if (!isRevealed) {
                                        btnClass += "border-border hover:border-accent-blue/50 hover:bg-accent-blue/5 text-primary";
                                    } else {
                                        if (isCorrect) btnClass += "bg-accent-green/10 border-accent-green text-accent-green-dark font-medium";
                                        else if (isSelected) btnClass += "bg-accent-red/10 border-accent-red text-accent-red-dark";
                                        else btnClass += "border-border text-secondary opacity-50";
                                    }

                                    return (
                                        <button
                                            key={optIdx}
                                            disabled={isRevealed}
                                            onClick={() => setShowAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
                                            className={btnClass}
                                        >
                                            <span className="inline-block w-6 font-mono text-secondary/60">{String.fromCharCode(65 + optIdx)}.</span> {opt}
                                            {isRevealed && isCorrect && <CheckCircle className="inline ml-2 float-right text-accent-green" size={18} />}
                                        </button>
                                    );
                                })}
                            </div>

                            <AnimatePresence>
                                {isRevealed && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="overflow-hidden"
                                    >
                                        <div className={clsx("mt-3 p-4 rounded-lg text-sm font-serif", showAnswers[qIdx] === q.answer ? "bg-accent-green/10 text-accent-green-dark" : "bg-accent-red/10 text-accent-red-dark")}>
                                            <strong>解析：</strong>{q.explanation}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const ReadingView = () => {
    const { currentChapterId, navigateToChapter } = useAppContext();

    const data = chapterDataMap[currentChapterId] || null;

    if (!data) {
        return (
            <div className="p-10 text-center text-secondary h-full flex flex-col items-center justify-center">
                <Book size={48} className="mb-4 opacity-20" />
                <h2 className="text-xl font-bold mb-2 text-primary">章节内容已完结</h2>
                <p>全书 1 - 15 章均已提供沉浸式精读内容，请从左侧侧边栏选择章节开始阅读。</p>
            </div>
        );
    }

    return (
        <motion.div
            key={data.id} // Re-animate if chapter changes
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="p-4 sm:p-8 md:p-12"
        >
            {/* Chapter Header */}
            <header className="mb-12 border-b border-border pb-8">
                <div className="inline-block px-3 py-1 mb-4 rounded-full bg-accent-blue/10 text-accent-blue text-xs font-bold tracking-wider uppercase">
                    {data.part}
                </div>
                <h1 className="text-3xl md:text-5xl font-black font-sans text-primary mb-2 leading-tight">
                    {data.title}
                </h1>
                <h2 className="text-xl text-secondary font-mono italic mb-6">
                    {data.titleEn}
                </h2>

                <div className="bg-paper rounded-2xl p-5 sm:p-6 border border-border shadow-sm mb-6 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-center">
                    <div className="flex-1">
                        <h3 className="text-sm font-bold text-secondary mb-1 uppercase tracking-wider">本章核心</h3>
                        <p className="text-primary font-serif italic border-l-4 border-accent-orange pl-3 py-1">
                            {data.summary}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-secondary font-medium font-sans">
                    <div className="flex items-center gap-1 px-3 py-1.5 bg-card rounded-md border border-border">
                        <Clock size={16} className="text-accent-blue" />
                        {data.readTime}
                    </div>
                    <div className="flex items-center gap-1 px-3 py-1.5 bg-card rounded-md border border-border">
                        <Target size={16} className="text-accent-red" />
                        难度：{'⭐'.repeat(data.difficulty)}
                    </div>
                </div>
            </header>

            {/* Mindmap Section */}
            <section className="mb-12">
                <h3 className="text-xl font-bold font-sans text-primary flex items-center gap-2 mb-4">
                    <AlignLeft className="text-accent-purple" /> 本章脉络
                </h3>
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                    <ul className="space-y-3 font-serif">
                        {data.mindmap.map((node, idx) => (
                            <li key={idx}>
                                <div className="font-bold text-primary">{node.text}</div>
                                <div className="ml-4 mt-1 pl-4 border-l-2 border-border space-y-1">
                                    {node.children.map((child, cIdx) => (
                                        <div key={cIdx} className="text-secondary text-sm relative">
                                            <span className="absolute -left-[21px] top-1/2 -translate-y-1/2 w-4 border-t-2 border-border"></span>
                                            {child}
                                        </div>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <hr className="my-10 border-border" />

            {/* Detailed Content rendering */}
            <div className="space-y-16 max-w-3xl">
                {data.sections.map((sec) => (
                    <section key={sec.id}>
                        <h2 className="text-2xl font-bold font-sans text-primary mb-6 flex items-center">
                            <span className="w-2 h-8 bg-accent-blue rounded-r-md mr-3 inline-block"></span>
                            {sec.title}
                        </h2>

                        <div className="space-y-6">
                            {sec.contents.map((item, idx) => {
                                switch (item.type) {
                                    case 'concept':
                                        return <ConceptBlock key={idx} {...item} />;
                                    case 'confusion':
                                        return <ConfusionTable key={idx} {...item} />;
                                    case 'scenario':
                                        return <ScenarioBubble key={idx} {...item} />;
                                    case 'quiz':
                                        return <QuizBlock key={idx} {...item} />;
                                    default:
                                        return null;
                                }
                            })}
                        </div>
                    </section>
                ))}
            </div>

            {/* Next Chapter Hook */}
            <div className="mt-16 pt-8 border-t border-border flex justify-end">
                <button
                    className="px-6 py-3 bg-accent-blue hover:bg-accent-blue-dark text-white rounded-xl font-bold font-sans transition-colors shadow-sm flex items-center gap-2"
                    onClick={() => {
                        // Very basic "next chapter" logic for mock
                        const nextId = 'chap-' + (parseInt(currentChapterId.split('-')[1]) + 1);
                        if (chapterDataMap[nextId]) {
                            navigateToChapter(nextId);
                            window.scrollTo(0, 0);
                        } else {
                            alert('非常抱歉，下一章仍在制作中。');
                        }
                    }}
                >
                    前往下一章 &rarr;
                </button>
            </div>

        </motion.div>
    );
};

export default ReadingView;
