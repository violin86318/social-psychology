export const chapter14Data = {
    id: "chap-14",
    title: "第14章 社会心理学与临床/健康",
    titleEn: "Social Psychology in the Clinic",
    part: "第四编：应用社会心理学",
    summary: "探讨认知偏差如何影响心理医生的诊断，以及消极思维模式如何让人陷入抑郁的深渊。",
    readTime: "约 45 分钟",
    difficulty: 3,
    prerequisites: "无",

    mindmap: [
        { text: "1. 临床诊断中的错觉", children: ["相关错觉", "事后聪明偏见", "证实偏差"] },
        { text: "2. 导致心理问题的行为模式", children: ["抑郁的认知模式", "抑郁现实主义", "孤独感"] },
        { text: "3. 怎样改变自己", children: ["通过外在行为引发内在改变", "良性循环"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 医生真的比我们更理性吗？",
            contents: [
                {
                    type: "concept",
                    name: "抑郁现实主义",
                    nameEn: "Depressive Realism",
                    definition: "轻度抑郁的人做出的自我判断往往比非抑郁的人更准确。“悲伤但更明智”效应。",
                    feynman: "普通人（非抑郁）其实活在一种对自己“盲目乐观”（比如高估自己的控制力，觉得未来一切都会好）的错觉里。而轻度抑郁的人，虽然消极，但却残忍地看清了客观现实：自己没那么厉害，世界也没那么美好。"
                },
                {
                    type: "concept",
                    name: "幻觉相关",
                    nameEn: "Illusory Correlation",
                    definition: "当人们预期发现明显联系时，他们往往倾向于将不相关的事件看作是有联系的。",
                    feynman: "你觉得某个星座的人都很渣。这就导致：当你遇到这个星座的渣男时，你大脑会发光说“你看！没错吧！”，而当你遇到其他星座的渣男，或者遇到这个星座的好男人时，你的大脑会自动过滤掉。这也会导致心理医生在诊断时过于依赖自己的主观刻板印象。"
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 抑郁是如何陷入死循环的",
            contents: [
                {
                    type: "concept",
                    name: "悲观的解释风格",
                    nameEn: "Pessimistic Explanatory Style",
                    definition: "习惯于把失败归因于内部的（我的错）、稳定的（永远都这样）和全局的（我所有事情都做不好）原因。",
                    feynman: "一次考试没考好。普通人会想：“这次题目太难了（外部），我也没复习好（不稳定），但我不至于一无是处（局部）”。而容易抑郁的人会想：“我真是个天选的蠢货（内部），以后肯定也考不过（稳定），我这辈子算是毁了（全局）”。这种归因方式会像无底洞一样吸走所有的生命力。"
                }
            ]
        }
    ]
};
