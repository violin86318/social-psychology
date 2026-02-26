export const chapter7Data = {
    id: "chap-7",
    title: "第7章 说服",
    titleEn: "Persuasion",
    part: "第二编：社会影响",
    summary: "什么样的人，在什么情况下，说什么样的话，能最有效地改变你的想法？",
    readTime: "约 50 分钟",
    difficulty: 3,
    prerequisites: "关联第4章态度与行为",

    mindmap: [
        { text: "1. 说服的两条路径", children: ["中心路径（讲理）", "外周路径（套近乎）"] },
        { text: "2. 说服的要素", children: ["传达者", "信息内容", "沟通渠道", "听众"] },
        { text: "3. 现实中的说服", children: ["邪教是如何洗脑的"] },
        { text: "4. 如何抵制说服", children: ["加强个人承诺", "态度免疫"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 说服的两极：走心还是走肾？",
            contents: [
                {
                    type: "concept",
                    name: "中心路径说服",
                    nameEn: "Central Route to Persuasion",
                    definition: "当人们积极主动、深入思考时，通过有力的论据引发的说服过程。",
                    feynman: "你买电脑时，仔细对比CPU、内存、硬盘、价格，这就走的是“中心路径”，全靠讲道理。"
                },
                {
                    type: "concept",
                    name: "外周路径说服",
                    nameEn: "Peripheral Route to Persuasion",
                    definition: "当人们不愿过多思考时，通过边缘线索（如演讲者的魅力）引发的说服过程。",
                    feynman: "你买电脑时，看到是喜欢的明星代言的，看都没看配置就买下了，这就走的是“外周路径”，全靠感觉。"
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 谁来说？说什么？",
            contents: [
                {
                    type: "concept",
                    name: "睡眠者效应",
                    nameEn: "Sleeper Effect",
                    definition: "人们在接受说服信息一段时间后，虽然可能忘记了信息来源的不可靠，但却保留了信息内容，导致态度的改变在事后才显现。",
                    feynman: "一开始听到八卦说某个明星出轨了，你知道是营销号瞎编的，所以不信。过了几个月，你忘了是营销号说的，只隐约记得“那个明星好像出过轨”。谣言就这样得逞了。"
                },
                {
                    type: "quiz",
                    questions: [
                        {
                            q: '想要说服听众，到底该唤起他们的“好心情”还是“恐惧感”？',
                            options: ['好心情', '恐惧感', '两者都有效，视情况而定'],
                            answer: 2,
                            explanation: '美食可以带来好心情，让人走外周路径更容易被说服（一边吃饭一边谈生意）；而适当的唤醒恐惧，并且给出解决办法时，也能极大地促成行为改变（比如烟盒上的烂肺图片）。'
                        }
                    ]
                }
            ]
        }
    ]
};
