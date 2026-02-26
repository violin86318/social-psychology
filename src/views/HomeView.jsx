import React from 'react';
import { useAppContext } from '../AppContext';
import { BookOpen, Search, FlaskConical, GitMerge, Lightbulb, PlayCircle, BookMarked, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const HomeView = () => {
    const { setCurrentTab, navigateToChapter } = useAppContext();

    // Basic stats
    const stats = [
        { label: '全书章节', value: '4编15章', icon: BookMarked, color: 'text-accent-blue' },
        { label: '核心概念', value: '80+', icon: Sparkles, color: 'text-accent-purple' },
        { label: '经典实验', value: '35+', icon: FlaskConical, color: 'text-accent-green' },
        { label: '心理学家', value: '25+', icon: "👤", color: 'text-accent-orange' },
    ];

    // Quick navigation cards
    const navigations = [
        { label: '开始阅读', desc: '跟着章节进度，使用费曼法精读', icon: BookOpen, color: 'bg-accent-blue/10 text-accent-blue hover:bg-accent-blue hover:text-white', action: () => navigateToChapter('chap-1') },
        { label: '概念搜索', desc: '忘了什么意思？来这里查查大白话解释', icon: Search, color: 'bg-accent-purple/10 text-accent-purple hover:bg-accent-purple hover:text-white', action: () => setCurrentTab('dictionary') },
        { label: '图鉴展览', desc: '重温那些改变我们认知的经典实验', icon: FlaskConical, color: 'bg-accent-green/10 text-accent-green hover:bg-accent-green hover:text-white', action: () => setCurrentTab('experiments') },
        { label: '生活应用', desc: '看看心理学怎么应用在我们的生活里', icon: Lightbulb, color: 'bg-accent-orange/10 text-accent-orange hover:bg-accent-orange hover:text-white', action: () => setCurrentTab('scenarios') },
    ];

    // Random daily recommendation
    const dailyInfo = {
        title: '达利和拉塔内旁观者效应实验',
        tag: '经典实验',
        content: '你知道吗？当你在大街上遇到紧急情况需要帮忙时，找一个特定的人求救（比如“穿红衣服的先生请帮帮我”），比对着人群大喊“谁来帮帮我”要有效得多！为什么？因为人群会分散责任。',
        action: () => setCurrentTab('experiments')
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-6 md:p-10 space-y-12"
        >
            {/* Welcome Hero */}
            <section className="text-center max-w-2xl mx-auto space-y-6 pt-8">
                <h2 className="text-3xl md:text-4xl font-sans font-bold text-primary leading-tight">
                    嗨，社会心理学确实很厚，<br />
                    <span className="text-accent-orange">但你不是一个人在读。</span>
                </h2>
                <p className="text-lg text-secondary leading-relaxed font-serif">
                    这本书的核心其实只有一句话：<strong className="text-primary underline decoration-accent-blue/40 decoration-4 underline-offset-4">“人是怎么被别人影响的”</strong>。
                    这个网站就像一个耐心的学长/学姐坐在你旁边，陪你把复杂的理论翻译成你能听懂的“人话”。
                </p>
            </section>

            {/* Stats Grid */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, idx) => {
                    const Icon = typeof stat.icon === 'string' ? () => <span className="text-2xl">{stat.icon}</span> : stat.icon;
                    return (
                        <div key={idx} className="bg-paper p-6 rounded-2xl border border-border shadow-sm text-center transform transition hover:-translate-y-1">
                            <div className={clsx("w-12 h-12 mx-auto rounded-full bg-card shadow-sm flex items-center justify-center mb-3", stat.color)}>
                                <Icon size={24} />
                            </div>
                            <h3 className="text-2xl font-sans font-black text-primary mb-1">{stat.value}</h3>
                            <p className="text-sm text-secondary font-medium">{stat.label}</p>
                        </div>
                    );
                })}
            </section>

            <hr className="border-border hidden md:block" />

            {/* Guide Cards */}
            <section className="space-y-6">
                <h3 className="text-xl font-sans font-bold flex items-center gap-2">
                    <PlayCircle className="text-accent-blue" />
                    怎么使用这个网站？
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                    {navigations.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={item.action}
                            className="text-left group bg-paper border border-border rounded-xl p-5 hover:border-accent-blue/30 transition-all hover:shadow-md"
                        >
                            <div className="flex items-start gap-4">
                                <div className={clsx("p-3 rounded-lg transition-colors", item.color)}>
                                    <item.icon size={22} />
                                </div>
                                <div>
                                    <h4 className="font-sans font-bold text-lg mb-1 group-hover:text-accent-blue transition-colors">{item.label}</h4>
                                    <p className="text-secondary text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* Daily Recommendation */}
            <section className="bg-gradient-to-br from-accent-purple/5 to-accent-blue/5 rounded-2xl border border-accent-purple/10 p-6 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-accent-purple/10 transform rotate-12 rotate">
                    <Lightbulb size={120} />
                </div>
                <div className="relative z-10 flex flex-col items-start space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-purple/20 text-accent-purple text-xs font-bold uppercase tracking-wider">
                        今日推荐 · {dailyInfo.tag}
                    </span>
                    <h4 className="text-xl font-sans font-bold text-primary">{dailyInfo.title}</h4>
                    <p className="text-secondary leading-relaxed max-w-2xl text-base">
                        {dailyInfo.content}
                    </p>
                    <button
                        onClick={dailyInfo.action}
                        className="text-accent-purple hover:text-accent-purple-dark text-sm font-bold flex items-center gap-1 mt-2 transition-colors"
                    >
                        去看看详细实验 &rarr;
                    </button>
                </div>
            </section>
        </motion.div>
    );
};

export default HomeView;
