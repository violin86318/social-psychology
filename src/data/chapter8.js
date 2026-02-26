export const chapter8Data = {
    id: "chap-8",
    title: "第8章 群体影响",
    titleEn: "Group Influence",
    part: "第二编：社会影响",
    summary: "人在群体中，为什么会从“一条龙”变成“一条虫”，或者做出一个人绝不敢做的疯狂举动？",
    readTime: "约 55 分钟",
    difficulty: 4,
    prerequisites: "无",

    mindmap: [
        { text: "1. 社会助长作用", children: ["他人在场为什么会唤醒我们"] },
        { text: "2. 社会懈怠", children: ["人多力量小：拔河比赛"] },
        { text: "3. 去个性化", children: ["群体中的人在何时会失去自我"] },
        { text: "4. 群体极化与群体思维", children: ["讨论通常会强化先前的倾向", "为了和谐而放弃正确判断"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 为什么有观众时我会超常发挥/彻底演砸？",
            contents: [
                {
                    type: "concept",
                    name: "社会助长作用",
                    nameEn: "Social Facilitation",
                    definition: "他人在场会增强个体的唤醒水平，从而促进优势反应（熟练的任务做得更好，不熟练的任务做得更差）。",
                    feynman: "如果你平时是个篮球高手，有美女观众在场你会投得更准；如果你是个篮球菜鸟，有美女在场你会紧张得连球都运丢。"
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 为什么团队工作效率低下？",
            contents: [
                {
                    type: "concept",
                    name: "社会懈怠",
                    nameEn: "Social Loafing",
                    definition: "当人们在一个群体中为了共同目标而努力时，相较于为个人目标努力，他们倾向于付出更少的努力。",
                    feynman: "这就是典型的“三个和尚没水喝”。大学里做小组作业，如果最终分数算全组的，总有几个人会开始“划水”、“白嫖”。"
                }
            ]
        },
        {
            id: "sec-3",
            title: "3. 键盘侠是怎么炼成的？",
            contents: [
                {
                    type: "concept",
                    name: "去个性化",
                    nameEn: "Deindividuation",
                    definition: "在群体中，人们会失去自我意识和对自我评价的担忧，从而做出平时不会做的行为。",
                    feynman: "一个人走夜路连大声唱歌都不敢。但在演唱会上几万人一起，因为“法不责众”和“隐匿在人群里没人认识我”，平时最内向的人也会歇斯底里地尖叫。网络暴力也是同样的道理，披上匿名的马甲，骂人就不需要负责任了。"
                },
                {
                    type: "quiz",
                    questions: [
                        {
                            q: '开会讨论一个原本只有一点点冒险的项目，讨论完之后，大家做出了极其疯狂冒险的决定。这属于：',
                            options: ['去个性化', '社会助长', '大鱼小池塘效应', '群体极化'],
                            answer: 3,
                            explanation: '群体讨论不会让分歧折中，反而会让大家最初的倾向不断强化、走到极端，也就是“群体极化”。'
                        }
                    ]
                }
            ]
        }
    ]
};
