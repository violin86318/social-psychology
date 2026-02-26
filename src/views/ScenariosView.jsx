import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target } from 'lucide-react';
import { scenariosData } from '../data/mockScenarios';

const ScenariosView = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 md:p-10"
        >
            <div className="max-w-5xl mx-auto space-y-8">
                <header className="mb-10 pb-6 text-center space-y-4">
                    <h1 className="text-3xl md:text-4xl font-sans font-bold text-primary flex justify-center items-center gap-3">
                        <Lightbulb className="text-accent-orange" size={32} />
                        生活应用场景
                    </h1>
                    <p className="text-secondary font-serif max-w-2xl mx-auto">
                        学了社会心理学，到底有什么用？用心理学原理拆解我们的日常生活。
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {scenariosData.map((scenario, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className={`bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-all relative overflow-hidden`}
                        >
                            {/* Background gradient decorative element */}
                            <div className={`absolute -right-10 -top-10 w-32 h-32 bg-${scenario.color}/5 rounded-full blur-2xl`}></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-2xl bg-paper border border-border shadow-inner flex items-center justify-center text-3xl">
                                        {scenario.icon}
                                    </div>
                                    <h3 className={`text-2xl font-bold font-sans text-primary`}>{scenario.title}</h3>
                                </div>

                                <div className="space-y-4 mb-6">
                                    {scenario.questions.map((q, qIdx) => (
                                        <div key={qIdx} className="bg-paper p-4 rounded-xl border border-border">
                                            <div className="font-bold text-primary font-sans text-sm mb-1">{q.q}</div>
                                            <div className="text-secondary font-serif text-[15px] leading-relaxed">{q.a}</div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto pt-4 border-t border-dashed border-border flex gap-3 items-start">
                                    <Target className={`text-${scenario.color} shrink-0 mt-0.5`} size={20} />
                                    <p className="text-primary font-serif font-medium leading-relaxed">
                                        <span className="font-bold">实用建议：</span>{scenario.advice}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default ScenariosView;
