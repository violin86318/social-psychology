import React from 'react';
import { motion } from 'framer-motion';
import { Users, Quote } from 'lucide-react';
import { characterData } from '../data/mockDB';

const CharacterView = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10"
        >
            <div className="max-w-5xl mx-auto space-y-8">
                <header className="mb-10 pb-6 text-center space-y-4">
                    <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex justify-center items-center gap-3">
                        <Users className="text-accent-orange" size={32} />
                        心理科图鉴 · 人物档案
                    </h1>
                    <p className="text-secondary font-serif max-w-2xl mx-auto">
                        他们不是课本上冷冰冰的名字，而是充满好奇心、争议甚至疯狂的真实人物。
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {characterData.map((char, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col h-full shadow-sm hover:shadow-lg transition-all"
                        >
                            <div className="flex gap-6 items-start mb-6">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-orange/20 to-accent-yellow/10 flex items-center justify-center text-3xl shadow-inner border border-white/50 dark:border-white/5">
                                    👨🏼‍🔬
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold font-sans text-primary">{char.name}</h3>
                                    <div className="text-sm font-mono text-secondary mb-1">{char.nameEn}</div>
                                    <div className="inline-block px-2 py-1 bg-paper border border-border rounded text-xs text-secondary font-bold mt-2">
                                        {char.born} | {char.school}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 flex-1">
                                <div>
                                    <h4 className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">代表贡献</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {char.contribution.map((tag, i) => (
                                            <span key={i} className="px-3 py-1 bg-accent-blue/10 text-accent-blue text-sm rounded-full font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-paper p-4 rounded-xl text-primary font-serif text-[15px] leading-relaxed border border-border relative mt-4">
                                    <Quote size={20} className="text-border absolute -top-3 -left-2 bg-card rounded-full" />
                                    {char.story}
                                </div>
                            </div>

                            {/* Footer Quote */}
                            <div className="mt-6 pt-4 border-t border-dashed border-border text-center">
                                <blockquote className="italic font-serif text-secondary">
                                    "{char.quote}"
                                </blockquote>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default CharacterView;
