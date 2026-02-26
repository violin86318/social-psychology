import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Filter, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { experimentData } from '../data/mockDB';
import clsx from 'clsx';

const ExperimentCard = ({ exp }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            layout
            transition={{ duration: 0.3 }}
            className={clsx(
                "bg-card border rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow-md",
                isExpanded ? "border-accent-green" : "border-border"
            )}
        >
            <div
                className="p-5 sm:p-6 cursor-pointer flex flex-col md:flex-row gap-4"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-accent-green/10 text-accent-green text-xs font-bold px-2 py-1 rounded-md">
                            {exp.tag} · {exp.chapter}
                        </span>
                        <span className="flex text-accent-yellow">
                            {[...Array(exp.stars)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold font-sans text-primary mb-1">{exp.name}</h3>
                    <p className="text-sm font-mono text-secondary mb-3">{exp.nameEn}</p>
                    <div className="text-primary font-serif italic text-[15px] border-l-4 border-accent-green/30 pl-3 py-1 bg-accent-green/5 rounded-r-lg">
                        "{exp.summary}"
                    </div>
                </div>

                <div className="md:w-48 flex-shrink-0 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6 flex flex-col justify-center">
                    <div className="text-sm text-secondary font-medium">研究者</div>
                    <div className="font-bold text-primary font-sans">{exp.researcher}</div>
                    <div className="text-sm text-secondary font-mono mt-1">{exp.year}</div>

                    <button className="mt-4 flex items-center gap-1 text-sm font-bold text-accent-green hover:text-accent-green-dark transition-colors">
                        {isExpanded ? (
                            <><ChevronUp size={16} /> 收起详情</>
                        ) : (
                            <><ChevronDown size={16} /> 展开故事</>
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-border bg-paper"
                    >
                        <div className="p-6 space-y-6 max-w-4xl mx-auto font-serif text-[15px] leading-relaxed">
                            <div>
                                <h4 className="font-bold text-primary font-sans flex items-center gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-accent-blue/10 text-accent-blue flex items-center justify-center text-xs">1</div>
                                    研究背景
                                </h4>
                                <p className="text-secondary">{exp.bg}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-primary font-sans flex items-center gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-accent-orange/10 text-accent-orange flex items-center justify-center text-xs">2</div>
                                    实验过程
                                </h4>
                                <p className="text-secondary">{exp.process}</p>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-accent-green/5 p-4 rounded-xl border border-accent-green/20">
                                    <h4 className="font-bold text-accent-green-dark font-sans flex items-center gap-2 mb-2">
                                        🎯 惊人发现
                                    </h4>
                                    <p className="text-primary/90">{exp.result}</p>
                                </div>
                                <div className="bg-accent-purple/5 p-4 rounded-xl border border-accent-purple/20">
                                    <h4 className="font-bold text-accent-purple font-sans flex items-center gap-2 mb-2">
                                        💡 现代启示
                                    </h4>
                                    <p className="text-primary/90">{exp.meaning}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const ExperimentView = () => {
    const [selectedChapter, setSelectedChapter] = useState('all');

    // Get unique chapters for filter dropdown
    const chapters = ['all', ...new Set(experimentData.map(exp => exp.chapter))];

    const filteredData = selectedChapter === 'all'
        ? experimentData
        : experimentData.filter(exp => exp.chapter === selectedChapter);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10"
        >
            <div className="max-w-5xl mx-auto space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10 pb-6 border-b border-border">
                    <div className="space-y-3">
                        <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex items-center gap-3">
                            <FlaskConical className="text-accent-green" size={32} />
                            经典实验图鉴
                        </h1>
                        <p className="text-secondary font-serif">
                            每一个实验背后，都藏着一个让人细思极恐的人性真相。
                        </p>
                    </div>

                    <div className="relative">
                        <div className="flex items-center gap-2 bg-paper border border-border rounded-full px-4 py-2 text-sm text-secondary hover:bg-card transition-colors shadow-sm focus-within:border-accent-green">
                            <Filter size={16} />
                            <select
                                value={selectedChapter}
                                onChange={e => setSelectedChapter(e.target.value)}
                                className="appearance-none bg-transparent outline-none text-primary cursor-pointer pr-4 font-sans font-bold"
                            >
                                <option value="all">全书实验</option>
                                {chapters.filter(c => c !== 'all').sort((a, b) => {
                                    const numA = parseInt(a.replace(/[^\d]/g, ''), 10) || 0;
                                    const numB = parseInt(b.replace(/[^\d]/g, ''), 10) || 0;
                                    return numA - numB;
                                }).map(chap => (
                                    <option key={chap} value={chap}>{chap}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </header>

                <div className="space-y-6">
                    {filteredData.length > 0 ? (
                        filteredData.map((exp) => (
                            <ExperimentCard key={exp.id} exp={exp} />
                        ))
                    ) : (
                        <div className="text-center py-20 text-secondary">
                            该章节下暂无重点收录的实验。
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ExperimentView;
