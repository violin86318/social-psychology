export const chapter10Data = {
    id: "chap-10",
    title: "第10章 攻击行为：伤害他人",
    titleEn: "Aggression",
    part: "第三编：社会关系",
    summary: "探讨人类暴力的根源：我们是天生嗜血，还是被社会逼成了恶魔？",
    readTime: "约 50 分钟",
    difficulty: 3,
    prerequisites: "无",

    mindmap: [
        { text: "1. 攻击的概念", children: ["敌意性攻击与工具性攻击"] },
        { text: "2. 攻击的理论", children: ["生物学理论（基因与神经）", "挫折-攻击理论", "社会学习理论"] },
        { text: "3. 攻击的影响因素", children: ["厌恶事件", "唤醒", "媒体与暴力线索"] },
        { text: "4. 如何减少攻击", children: ["宣泄是否有效？", "社会学习的防患于未然"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 攻击也分类",
            contents: [
                {
                    type: "confusion",
                    comparisons: [
                        {
                            a: "敌意性攻击 (Hostile)",
                            b: "工具性攻击 (Instrumental)",
                            diff: "敌意性攻击是为了发泄愤怒，目标就是让你痛苦（比如因为口角打你一顿）；工具性攻击是把伤害作为达成目的的手段（如抢钱包时顺带捅你一刀，或者黑帮争夺地盘）。"
                        }
                    ]
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 为什么我们会生气、打人？",
            contents: [
                {
                    type: "concept",
                    name: "挫折-攻击理论",
                    nameEn: "Frustration-Aggression Theory",
                    definition: "目标受阻（挫折）会产生攻击的动机。",
                    feynman: "你在自动售货机投了钱，但可乐死活掉不下来，气得你狠狠踹了一脚售货机。很多无名火都是因为生活里的小挫折积攒起来的。"
                },
                {
                    type: "concept",
                    name: "相对剥夺",
                    nameEn: "Relative Deprivation",
                    definition: "感觉到自己不如自己所比较的人过得好。",
                    feynman: "一个月赚五千时，如果你身边的人赚四千，你过得很开心。但等你赚一万了，搬进高档小区发现邻居都赚十万，你反而会觉得委屈、愤怒并产生攻击冲动。因为攀比让你“觉得”自己被剥夺了应有的东西。"
                }
            ]
        },
        {
            id: "sec-3",
            title: "3. 媒体暴力的恶果",
            contents: [
                {
                    type: "scenario",
                    title: "电视与电子游戏",
                    text: "社会学习理论证明，如果我们从小就看着暴力电影长大，我们会把打架当成解决问题的默认方式。这就叫“社会脚本”（Social Scripts）。这就好比程序预装的代码，遇到冲突直接调用“挥拳头”的模块，而不是调用“沟通”的模块。"
                }
            ]
        }
    ]
};
