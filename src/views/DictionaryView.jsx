import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Book, Sparkles } from 'lucide-react';
import { useAppContext } from '../AppContext';
import { dictionaryData } from '../data/mockDB';

const DictionaryView = () => {
    const { searchQuery, setSearchQuery } = useAppContext();
    const [selectedChapter, setSelectedChapter] = useState('all');

    // Get unique chapters for filter dropdown
    const chapters = ['all', ...new Set(dictionaryData.map(item => item.chapter))];

    // Filter based on search query and selected chapter
    const filteredData = dictionaryData.filter(item => {
        const matchesSearch = item.term.includes(searchQuery) ||
            item.def.includes(searchQuery) ||
            item.termEn.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesChapter = selectedChapter === 'all' || item.chapter === selectedChapter;
        return matchesSearch && matchesChapter;
    });

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10"
        >
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="text-center space-y-4 mb-10">
                    <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex justify-center items-center gap-3">
                        <Book className="text-accent-purple" size={32} />
                        社会心理学词典
                    </h1>
                    <p className="text-secondary font-serif">收录全书核心概念，用大白话为你重新解释。</p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mt-6">
                        <div className="relative w-full sm:w-2/3">
                            <input
                                type="text"
                                placeholder="搜索你想查的概念..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full bg-paper border border-border focus:border-accent-purple rounded-full py-3 px-10 text-primary outline-none transition-colors shadow-sm"
                            />
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary" />
                        </div>

                        <div className="relative w-full sm:w-1/3">
                            <select
                                value={selectedChapter}
                                onChange={e => setSelectedChapter(e.target.value)}
                                className="w-full appearance-none bg-paper border border-border focus:border-accent-purple rounded-full py-3 px-4 pr-10 text-primary outline-none transition-colors shadow-sm cursor-pointer font-sans"
                            >
                                <option value="all">所有章节</option>
                                {chapters.filter(c => c !== 'all').sort((a, b) => {
                                    // Extract numbers for sorting (e.g. "第3章" -> 3)
                                    const numA = parseInt(a.replace(/[^\d]/g, ''), 10) || 0;
                                    const numB = parseInt(b.replace(/[^\d]/g, ''), 10) || 0;
                                    return numA - numB;
                                }).map(chap => (
                                    <option key={chap} value={chap}>{chap}</option>
                                ))}
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                            </div>
                        </div>
                    </div>
                </header>

                <AnimatePresence>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {filteredData.length > 0 ? (
                            filteredData.map((item, idx) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    key={item.term}
                                    className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
                                >
                                    <div className="absolute top-0 right-0 p-3 bg-accent-purple/10 text-accent-purple text-xs font-bold rounded-bl-2xl">
                                        {item.chapter}
                                    </div>

                                    <h3 className="text-xl font-bold font-sans text-primary mb-1">
                                        {item.term}
                                    </h3>
                                    <div className="text-xs text-secondary font-mono italic mb-4">
                                        {item.termEn}
                                    </div>

                                    <div className="space-y-3">
                                        <p className="font-serif text-[15px] leading-relaxed text-primary">
                                            <strong>标准定义：</strong>{item.def}
                                        </p>
                                        <div className="bg-accent-purple/5 p-3 rounded-xl border border-accent-purple/10">
                                            <p className="text-sm font-serif text-primary/90 flex items-start gap-2">
                                                <Sparkles size={16} className="text-accent-purple shrink-0 mt-0.5" />
                                                <span><strong>大白话解释：</strong>{item.feynman}</span>
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-2 text-center py-20 text-secondary">
                                <Search size={48} className="mx-auto mb-4 opacity-20" />
                                没有找到包含 <span className="text-primary font-bold">"{searchQuery}"</span> 的概念。
                            </div>
                        )}
                    </div>
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default DictionaryView;
