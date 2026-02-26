import React from 'react';
import { motion } from 'framer-motion';
import { User, Library, BookOpen, Clock, Lightbulb } from 'lucide-react';
import { bookStructure } from '../data/chapters';
import clsx from 'clsx';

const GuideView = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-6 md:p-10 space-y-12"
        >
            {/* 2.1 关于作者 */}
            <section className="space-y-6">
                <h2 className="text-2xl font-sans font-bold text-primary flex items-center gap-2">
                    <User className="text-accent-orange" />
                    关于作者：戴维·迈尔斯
                </h2>
                <div className="bg-paper border border-border rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
                    <div className="w-24 h-24 rounded-full bg-accent-orange/10 border-4 border-card shadow-sm flex-shrink-0 flex items-center justify-center text-4xl">
                        👨🏼‍🏫
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-primary font-sans">戴维·迈尔斯 (David G. Myers)</h3>
                        <p className="text-secondary leading-relaxed">
                            霍普学院心理学教授、科普写作大师。如果说有一本教材能被称为社会心理学领域的“圣经”，那就是迈尔斯教授的这本《社会心理学》。
                        </p>
                        <div className="bg-card rounded-lg p-4 border border-border">
                            <h4 className="font-bold text-sm text-primary mb-2 flex items-center gap-1"><Lightbulb size={16} className="text-accent-yellow" /> 他的写作风格：</h4>
                            <ul className="list-disc list-inside text-sm text-secondary space-y-1">
                                <li><strong>学术严谨但语言亲切：</strong> 像是在和你喝着咖啡聊天，而不是干巴巴地念讲义。</li>
                                <li><strong>善用故事和案例：</strong> 用生活中最真实的场景解释最复杂的理论。</li>
                                <li><strong>充满人文关怀：</strong> 他不仅告诉你“人为什么会这样”，还启发你思考“我们如何能更好”。</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2.2 全书结构鸟瞰 */}
            <section className="space-y-6">
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-sans font-bold text-primary flex items-center gap-2">
                        <Library className="text-accent-blue" />
                        全书结构鸟瞰
                    </h2>
                    <blockquote className="border-l-4 border-accent-blue/50 pl-4 py-1 text-secondary italic font-serif">
                        "先搞清楚我们的脑子是怎么想的（社会思维），再看看别人是怎么影响我们的（社会影响），然后看看我们是怎么对待别人的（社会关系），最后看看这些知识能用在哪里（应用）。"
                    </blockquote>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 mt-6">
                    {bookStructure.map((part, index) => {
                        const colors = ['bg-accent-blue/5 border-accent-blue/20 text-accent-blue',
                            'bg-accent-green/5 border-accent-green/20 text-accent-green',
                            'bg-accent-purple/5 border-accent-purple/20 text-accent-purple',
                            'bg-accent-orange/5 border-accent-orange/20 text-accent-orange'];
                        const colorClass = colors[index % colors.length];

                        return (
                            <div key={part.id} className={clsx("rounded-2xl border p-5 transition-shadow hover:shadow-md", colorClass.split(' ')[1])}>
                                <div className={clsx("inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-4", colorClass.split(' ')[0], colorClass.split(' ')[2])}>
                                    STEP {index + 1}
                                </div>
                                <h3 className="text-lg font-bold font-sans text-primary mb-1">{part.title}</h3>
                                <p className="text-sm text-secondary mb-4">{part.subtitle}</p>

                                <ul className="space-y-2">
                                    {part.chapters.map(chap => (
                                        <li key={chap.id} className="text-sm flex items-start gap-2 text-primary/80">
                                            <span className="text-xs opacity-50 mt-1">🏷️</span>
                                            {chap.title}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* 2.3 阅读建议 */}
            <section className="space-y-6">
                <h2 className="text-2xl font-sans font-bold text-primary flex items-center gap-2">
                    <BookOpen className="text-accent-purple" />
                    阅读建议
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-paper p-6 rounded-2xl border border-border">
                        <h3 className="font-bold text-accent-purple mb-3 flex items-center gap-2">
                            <Clock size={18} /> 阅读节奏
                        </h3>
                        <p className="text-sm text-secondary leading-relaxed mb-4">
                            <strong>按章节顺序 vs 按兴趣跳读？</strong><br />
                            都可以！前三编内容有一定递进关系，但每一章基本可以独立阅读。如果你对恋爱感兴趣，完全可以先看第11章。如果你想知道骗子怎么洗脑，可以直接翻到第7章。
                        </p>
                        <p className="text-sm text-secondary leading-relaxed">
                            <strong>时间估算：</strong><br />
                            每章平均需要 <strong>45-60分钟</strong> 进行精读和思考。不用急，慢慢来，读懂比读完更重要。
                        </p>
                    </div>

                    <div className="bg-paper p-6 rounded-2xl border border-border">
                        <h3 className="font-bold text-accent-green mb-3 flex items-center gap-2">
                            <Lightbulb size={18} /> 学习方法推荐
                        </h3>
                        <p className="text-sm text-secondary leading-relaxed mb-4">
                            <strong>💡 费曼学习法：</strong><br />
                            边读边试着用自己的话解释给别人听。如果你不能用大白话解释一个概念（比如“认知失调”），说明你还没真正理解它。本网站的【逐章精读】里为你准备了大量“费曼解释”示范。
                        </p>
                        <p className="text-sm text-secondary leading-relaxed">
                            <strong>🔗 建立连接：</strong><br />
                            每学到一个理论，就立刻想一想：“这在我的生活里发生过吗？”（比如双十一冲动消费是因为什么原理？）。
                        </p>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default GuideView;
