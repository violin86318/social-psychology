export const chapter9Data = {
    id: "chap-9",
    title: "第9章 偏见：不喜欢他人",
    titleEn: "Prejudice",
    part: "第三编：社会关系",
    summary: "偏见无处不在。它是如何产生的，为什么这么难以消除？",
    readTime: "约 60 分钟",
    difficulty: 4,
    prerequisites: "无",

    mindmap: [
        { text: "1. 偏见的本质和力量", children: ["偏见、刻板印象与歧视"] },
        { text: "2. 偏见的社会根源", children: ["社会不平等", "社会化（我们）与群内偏差"] },
        { text: "3. 偏见的动机根源", children: ["挫折与攻击（替罪羊理论）", "社会同一性理论"] },
        { text: "4. 偏见的认知根源", children: ["类别化", "独特性：关注差异"] }
    ],

    sections: [
        {
            id: "sec-1",
            title: "1. 概念辨析：偏见三兄弟",
            contents: [
                {
                    type: "confusion",
                    comparisons: [
                        {
                            a: "偏见 (Prejudice)",
                            b: "刻板印象 (Stereotype)",
                            diff: "偏见是一种“态度”（我不喜欢某地人）；刻板印象是一种“关于特征的信念”（我认为某地人都爱骗人）；歧视是一种“行为”（我不招某地人来工作）。"
                        }
                    ]
                }
            ]
        },
        {
            id: "sec-2",
            title: "2. 为什么我们要排外？",
            contents: [
                {
                    type: "concept",
                    name: "内群体偏差",
                    nameEn: "Ingroup Bias",
                    definition: "偏爱自己所属的群体的倾向。",
                    feynman: "即使是随机扔硬币把你分到红队，五分钟后你也会觉得“我们红队的人比蓝队的人聪明、善良”。我们会本能地给自己人加滤镜。"
                },
                {
                    type: "concept",
                    name: "替罪羊理论",
                    nameEn: "Scapegoat Theory",
                    definition: "当遇到挫折时人们常常把怒气发泄到弱势群体身上。",
                    feynman: "二战时德国经济崩溃，希特勒将犹太人描绘成导致这一切的罪人，犹太人就成了愤怒民众的替罪羊。"
                }
            ]
        },
        {
            id: "sec-3",
            title: "3. 世界是公平的吗？",
            contents: [
                {
                    type: "concept",
                    name: "公正世界现象",
                    nameEn: "Just-world Phenomenon",
                    definition: "相信世界是公平的，人们得到他们应得的东西的倾向。通常表现为“受害者有罪论”。",
                    feynman: "看到女生大半夜被袭击，有人就会说：“谁让她穿那么暴露？正经女孩谁大半夜出去？”这是因为如果承认无辜的人也会飞来横祸，会让我们这世界失去安全感。为了维持我们这种虚假的安全感，我们宁愿相信“可怜之人必有可恨之处”。"
                }
            ]
        }
    ]
};
