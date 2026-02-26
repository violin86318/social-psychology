import React from 'react';
import { motion } from 'framer-motion';
import { GitMerge, Map } from 'lucide-react';
import { bookStructure } from '../data/chapters';

const MindmapView = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10"
        >
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="mb-10 pb-6 text-center space-y-4">
                    <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex justify-center items-center gap-3">
                        <GitMerge className="text-accent-blue" size={32} />
                        全书思维导图
                    </h1>
                    <p className="text-secondary font-serif">
                        从宏观视角俯瞰社会心理学的知识网络。
                    </p>
                </header>

                <div className="bg-paper border border-border p-6 sm:p-10 rounded-3xl shadow-sm">
                    <div className="flex items-center gap-2 mb-8 text-primary font-bold font-sans">
                        <div className="w-8 h-8 rounded-lg bg-primary text-paper flex items-center justify-center">
                            <Map size={18} />
                        </div>
                        社会心理学理论大厦
                    </div>

                    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                        {bookStructure.map((part, index) => {
                            const bgColors = ['bg-accent-blue', 'bg-accent-green', 'bg-accent-purple', 'bg-accent-orange'];
                            const lightColors = ['bg-accent-blue/10 border-accent-blue/20', 'bg-accent-green/10 border-accent-green/20', 'bg-accent-purple/10 border-accent-purple/20', 'bg-accent-orange/10 border-accent-orange/20'];

                            return (
                                <div key={part.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className={`flex items-center justify-center w-8 h-8 rounded-full border-4 border-paper shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${bgColors[index % bgColors.length]} text-white font-bold text-xs z-10`}>
                                        {index + 1}
                                    </div>

                                    <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl border shadow-sm ${lightColors[index % lightColors.length]}`}>
                                        <div className="font-bold text-lg font-sans text-primary mb-1">{part.title}</div>
                                        <div className="text-sm text-secondary font-serif mb-3">{part.subtitle}</div>
                                        <ul className="space-y-1.5 border-t border-border/50 pt-3">
                                            {part.chapters.map(chap => (
                                                <li key={chap.id} className="text-sm font-serif text-primary/80 flex items-start gap-2">
                                                    <span className="shrink-0 mt-0.5 w-[4px] h-[4px] rounded-full bg-secondary/50"></span>
                                                    <span className="leading-snug">{chap.title}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MindmapView;
