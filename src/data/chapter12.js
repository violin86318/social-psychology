export const chapter12Data = {
    id: "chap-12",
    title: "第12章 帮助行为",
    titleEn: "Helping",
    part: "第三编：社会关系",
    summary: "为什么在有人落水时我们挺身而出，有时却又袖手旁观？",
    readTime: "约 50 分钟",
    difficulty: 3,
    prerequisites: "无",

    mindmap: [
        { text: "1. 为什么帮助", children: ["社会交换：成本与收益", "社会规范", "进化心理学分析：亲缘选择"] },
        { text: "2. 何时帮助", children: ["旁观者效应", "时间压力", "相似的人"] },
        { text: "3. 谁会帮助", children: ["性格特征与性别", "宗教信仰"] },
        { text: "4. 如何增加帮助", children: ["消除对旁观者的约束", "树立帮助榜样"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 世上有没有无私的爱？",
            contents: [
                {
                    type: "concept",
                    name: "社会交换理论",
                    nameEn: "Social-Exchange Theory",
                    definition: "人类互动本质上是使报酬最大化和成本最小化的无意识计算。",
                    feynman: "哪怕是献血这种好事，你潜意识里也是觉得“虽然挨了一针很疼（成本），但做好事让我感觉自己很伟大，免除了我良心上的内疚（收益）”。所以其实帮别人本质上也是在帮自己好受。"
                },
                {
                    type: "concept",
                    name: "互惠规范",
                    nameEn: "Reciprocity Norm",
                    definition: "人们常常觉得对于那些曾帮助过自己的人，自己也应当予以帮助。",
                    feynman: "中国人讲的“投桃报李”。这是一种深深刻在人类文化骨子里的社交契约，不懂互惠的人很容易在群体中被孤立。"
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 残酷的真相：人越多，越冷漠",
            contents: [
                {
                    type: "concept",
                    name: "旁观者效应",
                    nameEn: "Bystander Effect",
                    definition: "如果有除自己外的其他旁观者在场，人们提供帮助的可能性就会降低。",
                    feynman: "不是因为围观的人坏，而是因为“责任分散”了。如果你是一个人在胡同里看到有人摔倒，你100%会去扶；如果在有200人的商场里看人摔倒，你心里会觉得“肯定有医生或者保安去弄的，我不去凑热闹了”。结果200个人都是这么想的。"
                },
                {
                    type: "scenario",
                    title: "如何打破旁观者效应",
                    text: "如果你在大街上突发心脏病，不要只喊“救命！”。正确的做法是盯着人群中一个具体的人，比如“那位穿红衣服的大哥！你，对就是你！我心脏病发了，请帮我打120！”这就把原本分散给几十个人的责任，硬生生砸到了他一个人头上，他不去帮你都会心怀无比的内疚。"
                }
            ]
        }
    ]
};
