export const chapter15Data = {
    id: "chap-15",
    title: "第15章 社会心理学与法律/可持续",
    titleEn: "Social Psychology in Court & Sustainable Future",
    part: "第四编：应用社会心理学",
    summary: "目击者的记忆为什么靠不住？我们如何利用心理学来拯救地球并最终获得幸福？",
    readTime: "约 55 分钟",
    difficulty: 3,
    prerequisites: "无",

    mindmap: [
        { text: "1. 目击者的证词可靠吗？", children: ["误导信息效应", "重构记忆"] },
        { text: "2. 影响陪审团的因素", children: ["被告的特征", "法官的指示"] },
        { text: "3. 心理学与可持续未来", children: ["气候变化的心理障碍", "物质主义与幸福感", "如何增加主观幸福感"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 你的记忆骗了你",
            contents: [
                {
                    type: "concept",
                    name: "误导信息效应",
                    nameEn: "Misinformation Effect",
                    definition: "将误导性信息整合入人们对某事件的记忆中。",
                    feynman: "你看到两辆车发生轻微碰撞。如果警察问你：“这两辆车**相撞**的时候速度有多快？”，你回忆出的速度会比警察问你“这两辆车**接触**的时候速度有多快？”要高得多。只是换了一个词汇，就神不知鬼不觉地改写了你脑子里的“案发现场记忆”。目击证词其实极其不可靠！"
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 到底什么能带来幸福？",
            contents: [
                {
                    type: "concept",
                    name: "适应水平现象",
                    nameEn: "Adaptation-Level Phenomenon",
                    definition: "我们通过先前经验所定义的中性水平来判断我们现在的经验（如声音、温度、收入等）的倾向。",
                    feynman: "也就是俗称的“由奢入俭难”。你的工资从五千涨到五万，头几个月你会觉得无比幸福。但很快你就会适应这个五万的薪水，它变成了你判断幸福的“新及格线”（中性水平）。赚得再多，你的幸福感最终还是会因为适应力而回归到平均值。"
                },
                {
                    type: "quiz",
                    questions: [
                        {
                            q: '既然赚得更多无法带来长久的幸福感，那么社会心理学给出的获得真正主观幸福感的建议中，最重要的一条往往是：',
                            options: ['学会降低期望值', '拥有亲密的社群和人际关系', '不断购买令人兴奋的新体验', '完全摒弃物质生活去深山隐居'],
                            answer: 1,
                            explanation: '人是一种极度依赖社会联结的动物。无数纵向研究证明，主观幸福感的最强预测指标，不是财富也不是健康，而是拥有长期、紧密、相互支持的亲密关系。'
                        }
                    ]
                }
            ]
        }
    ]
};
