export const chapter5Data = {
    id: "chap-5",
    title: "第5章 基因、文化与性别",
    titleEn: "Genes, Culture, and Gender",
    part: "第二编：社会影响",
    summary: "探讨先天（基因）和后天（文化）是如何共同塑造我们的社会行为，特别是在性别差异上的表现。",
    readTime: "约 45 分钟",
    difficulty: 3,
    prerequisites: "无",

    mindmap: [
        { text: "1. 基因与文化", children: ["进化心理学视角", "文化的多样性与相似性"] },
        { text: "2. 性别差异", children: ["独立性与联系性", "社会支配性", "攻击性", "性特征"] },
        { text: "3. 进化与性别", children: ["择偶偏好", "对进化心理学的反思"] },
        { text: "4. 文化与性别", children: ["性别角色随时间而变", "性别角色随文化而变"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 天生如此还是后天养成？",
            contents: [
                {
                    type: "concept",
                    name: "进化心理学",
                    nameEn: "Evolutionary Psychology",
                    definition: "研究自然选择如何使那些有利于基因延续的特质保留下来的学科。",
                    feynman: "为什么大多数人都害怕蛇和蜘蛛，虽然其实被车撞的概率更高？因为在远古时期，怕蛇和蜘蛛的祖先活下来了，并把“害怕”的基因传给了我们。"
                },
                {
                    type: "scenario",
                    title: "私人空间的文化差异",
                    text: "北欧人排队时恨不得隔开两米远，而拉美人交谈时几乎要贴到对方脸上。文化规范（个人空间）深深影响着我们的舒适感。"
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 男人和女人到底有多不同？",
            contents: [
                {
                    type: "concept",
                    name: "同理心",
                    nameEn: "Empathy",
                    definition: "能够体验他人的感受，将心比心。女性通常不仅在自评中具有更高的同理心，在实际表现中也更善于共情。",
                    feynman: "男孩聚在一起往往更看重“等级和权力”（谁是最厉害的），而女孩聚在一起往往更看重“关系和联系”（谁和谁是好朋友）。"
                },
                {
                    type: "confusion",
                    comparisons: [
                        {
                            a: "生理性别 (Sex)",
                            b: "社会性别 (Gender)",
                            diff: "生理性别是指出生时的生物学特征（XX和XY染色体）；社会性别是指社会文化赋予男女性的特征、角色和行为。"
                        }
                    ]
                }
            ]
        }
    ]
};
