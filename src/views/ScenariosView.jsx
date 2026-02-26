import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target } from 'lucide-react';
import { chapterDataMap } from '../data/allChapters';

const ScenariosView = () => {
    // Extract everything that looks like a scenario from chapter content
    const dynamicScenarios = useMemo(() => {
        let extracted = [];
        Object.values(chapterDataMap).forEach(chap => {
            if (chap.content) {
                chap.content.forEach(section => {
                    if (section.type === 'action' || section.type === 'scenario') {
                        extracted.push({
                            chapterId: chap.id,
                            chapterTitle: chap.title,
                            icon: "💡",
                            title: section.title || "生活应用",
                            color: "accent-blue", // Default color
                            questions: [
                                { q: "核心洞察", a: section.text }
                            ],
                            advice: "结合本章核心理论，将其应用到您的日常生活中。"
                        });
                    }
                });
            }
        });

        // As a fallback/default if the chapters don't have enough 'action' blocks,
        // we keep the static ones but tag them as general.
        const defaultScenarios = [
            {
                chapterTitle: "综合应用",
                icon: "🛒",
                title: "消费与购物",
                color: "accent-red",
                questions: [
                    { q: "商家用了哪些心理学套路？", a: "锚定效应（先把原价标得很高）、稀缺性原理（“倒计时最后两件”）" },
                    { q: "登门槛效应", a: "先让你办一张免费的普通会员卡，下次再推销充值卡就容易多了。" }
                ],
                advice: "买东西前，把商品放进购物车冷却24小时，这能有效阻断“稀缺性”带来的冲动感。"
            },
            {
                chapterTitle: "综合应用",
                icon: "💼",
                title: "职场与社交",
                color: "accent-blue",
                questions: [
                    { q: "为什么开会时大家都不说真话？", a: "这是典型的群体思维，为了保持表面的和谐，大家本能地压制了不同的声音。" },
                    { q: "如何避免团队中的“摸鱼”？", a: "破解社会懈怠的方法是让个人的贡献清晰可见，而不是所有的成果都算在“集体头上”。" }
                ],
                advice: "在开重要会议时，可以专门指定一个人扮演“魔鬼代言人”，负责挑刺，这能有效打破群体思维。"
            },
            {
                chapterTitle: "综合应用",
                icon: "💑",
                title: "恋爱与亲密关系",
                color: "accent-purple",
                questions: [
                    { q: "为什么异地恋容易分手？", a: "因为失去了物理上的“接近性”，曝光效应减弱，日常的生活交集变少。" },
                    { q: "激情消退后怎么办？", a: "激情之爱必然会转化为伴侣之爱，接受平淡，通过“自我表露”加深理解。" }
                ],
                advice: "吵架时要警惕基本归因错误：不要觉得对方做错事是因为“他就是个坏人”，多想想他是不是太累了或者遇到了什么麻烦（情境因素）。"
            }
        ];

        return extracted.length > 0 ? extracted : defaultScenarios;
    }, []);

    const colors = ["accent-red", "accent-blue", "accent-purple", "accent-orange", "accent-green"];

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
                    {dynamicScenarios.map((scenario, idx) => {
                        const themeColor = scenario.color && scenario.color.startsWith('accent-') ? scenario.color : colors[idx % colors.length];

                        return (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className={`bg-card border border-border rounded-3xl p-6 sm:p-8 flex flex-col h-full shadow-sm hover:shadow-md transition-all relative overflow-hidden`}
                            >
                                <div className="absolute top-0 right-0 p-3 bg-paper border-b border-l border-border text-secondary text-xs font-bold rounded-bl-2xl z-20 shadow-sm">
                                    {scenario.chapterTitle}
                                </div>

                                {/* Background gradient decorative element */}
                                <div className={`absolute -right-10 -top-10 w-32 h-32 bg-${themeColor}/5 rounded-full blur-2xl`}></div>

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
                                        <Target className={`text-${themeColor} shrink-0 mt-0.5`} size={20} />
                                        <p className="text-primary font-serif font-medium leading-relaxed">
                                            <span className="font-bold">实用建议：</span>{scenario.advice}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </motion.div>
    );
};

export default ScenariosView;
