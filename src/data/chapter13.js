export const chapter13Data = {
    id: "chap-13",
    title: "第13章 冲突与和解",
    titleEn: "Conflict and Peacemaking",
    part: "第三编：社会关系",
    summary: "无论是一个家庭、一个公司还是两个国家，既然有资源竞争，冲突就永远不可避免。怎么化解？",
    readTime: "约 55 分钟",
    difficulty: 4,
    prerequisites: "建议先阅读第3章及第9章",

    mindmap: [
        { text: "1. 冲突的原因", children: ["社会困境（囚徒困境、公地悲剧）", "竞争", "知觉到的不公", "误解"] },
        { text: "2. 如何获得和平", children: ["接触", "合作（共同目标）", "沟通", "和解"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 经典的社会困境",
            contents: [
                {
                    type: "concept",
                    name: "公地悲剧",
                    nameEn: "Tragedy of the Commons",
                    definition: "当人们过度消耗共享资源而不承担成本时，即使大家都知道这么做最终会毁了所有人，悲剧也必将发生。",
                    feynman: "村子里有一片免费的公共草地。每个牧民都想：我就多养一只羊，对这片大草地来说不仅不疼不痒，我还能多赚钱。结果所有牧民都这么想，草地很快就被羊吃秃了，最后大家一起饿死。这就是全球变暖、过度捕捞背后的血淋淋真相。"
                },
                {
                    type: "confusion",
                    comparisons: [
                        {
                            a: "零和游戏 (Zero-Sum Game)",
                            b: "非零和游戏 (Non-Zero-Sum Game)",
                            diff: "零和是你死我活，你赢了这块蛋糕我就吃不到；非零和（绝大多数社会困境都是这种）是合作我们可以把蛋糕做大，不合作我们会一起让蛋糕掉地上。"
                        }
                    ]
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 镜子里的敌人",
            contents: [
                {
                    type: "concept",
                    name: "镜像知觉",
                    nameEn: "Mirror-Image Perceptions",
                    definition: "冲突当事人常常对对方抱有同样扭曲的刻板印象（我觉得你自私邪恶，你觉得我自私邪恶）。",
                    feynman: "冷战时美国人觉得苏联人是想要毁灭世界的战争狂人；同一时间，苏联人看美国人也是想要称霸地球的帝国资本恶魔。双方都在“镜像”中看到了自己的恐惧，并把它投射到了对方身上。"
                }
            ]
        },
        {
            id: "sec-3",
            title: "3. 怎样才能重归于好？",
            contents: [
                {
                    type: "concept",
                    name: "超级目标",
                    nameEn: "Superordinate Goal",
                    definition: "一个所有群体都渴望达成、但仅仅靠单个群体无法实现的目标。",
                    feynman: "谢里夫把两个互相敌视的男孩夏令营队伍放在了一起。怎么让他们和好？讲道理没用，一起看电影也没用（接触反而会打架）。最后，谢里夫故意弄坏了唯一运送食物的卡车，两个仇人队伍不得不齐心协力去推车（不合作大家都没饭吃）。推完车后，大家就成了好朋友。因此，化解深仇大恨的最佳办法是给他们一个“只能靠合作才能战胜的外部共同敌人或危机”。"
                }
            ]
        }
    ]
};
