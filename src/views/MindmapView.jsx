import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitMerge, Map, ChevronRight } from 'lucide-react';
import { chapterDataMap } from '../data/allChapters';

const MindmapView = () => {
    // Collect chapters that have a mindmap
    const chaptersWithMindmap = Object.values(chapterDataMap).filter(chap => chap.mindmap && chap.mindmap.length > 0);
    const [selectedChapterId, setSelectedChapterId] = useState(chaptersWithMindmap.length > 0 ? chaptersWithMindmap[0].id : null);

    const activeChapter = selectedChapterId ? chapterDataMap[selectedChapterId] : null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10 flex flex-col md:flex-row gap-8"
        >
            {/* Sidebar for choosing chapter */}
            <div className="w-full md:w-64 flex-shrink-0 space-y-4">
                <h2 className="text-xl font-bold font-sans text-primary mb-4 flex items-center gap-2">
                    <Map className="text-accent-blue" size={20} /> 章节索引
                </h2>
                <div className="flex flex-col gap-2 relative">
                    {chaptersWithMindmap.map(chap => (
                        <button
                            key={chap.id}
                            onClick={() => setSelectedChapterId(chap.id)}
                            className={`text-left px-4 py-3 rounded-xl transition-all font-sans text-sm font-bold flex justify-between items-center ${selectedChapterId === chap.id
                                    ? 'bg-accent-blue text-white shadow-md shadow-accent-blue/30 z-10'
                                    : 'bg-paper border border-border text-secondary hover:bg-card hover:text-primary z-0'
                                }`}
                        >
                            <span className="truncate pr-2">{chap.title}</span>
                            {selectedChapterId === chap.id && <ChevronRight size={16} />}
                        </button>
                    ))}
                </div>
            </div>

            {/* Mindmap Content */}
            <div className="flex-1 max-w-4xl space-y-8">
                <header className="mb-10 pb-6 border-b border-border">
                    <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex items-center gap-3 mb-4">
                        <GitMerge className="text-accent-blue" size={32} />
                        {activeChapter ? activeChapter.title : "思维导图"}
                    </h1>
                    <p className="text-secondary font-serif">
                        {activeChapter ? activeChapter.summary : "选择左侧章节查看对应的知识结构。建立知识框架，是真正理解社会心理学的第一步。"}
                    </p>
                </header>

                <div className="relative pt-4 pl-4 md:pl-8">
                    {/* Vertical timeline line */}
                    <div className="absolute left-[27px] md:left-[43px] top-0 bottom-0 w-1 bg-border rounded-full" />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedChapterId}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-12"
                        >
                            {activeChapter && activeChapter.mindmap ? (
                                activeChapter.mindmap.map((node, i) => (
                                    <div key={i} className="relative">
                                        {/* Main Node */}
                                        <div className="flex items-center gap-6 mb-4">
                                            <div className="w-8 h-8 rounded-full bg-accent-blue text-white flex items-center justify-center font-bold font-sans shadow-md z-10 shrink-0">
                                                {i + 1}
                                            </div>
                                            <div className="bg-card border-2 border-accent-blue/20 px-6 py-3 rounded-2xl shadow-sm text-primary font-bold font-sans text-lg">
                                                {node.text}
                                            </div>
                                        </div>

                                        {/* Children Nodes */}
                                        <div className="ml-12 md:ml-16 pl-4 border-l-2 border-dashed border-border/70 space-y-3 pt-2">
                                            {node.children.map((child, j) => (
                                                <div key={j} className="flex items-center gap-4 relative">
                                                    <div className="absolute -left-[17px] w-4 h-0.5 bg-border/70"></div>
                                                    <div className="bg-paper border border-border px-4 py-2 rounded-xl text-primary/80 font-serif text-[15px] hover:border-accent-blue/30 hover:bg-accent-blue/5 transition-colors cursor-default">
                                                        {child}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-secondary italic">本章节暂无结构导图。</div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default MindmapView;
