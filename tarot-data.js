// 塔罗牌数据
const tarotCards = [
    {
        id: 1,
        name: "愚者",
        symbol: "🃏",
        meaning: "新的开始，纯真的心灵，冒险精神。代表着无限的可能性和对未知的勇敢探索。",
        keywords: ["新开始", "冒险", "纯真", "自由"]
    },
    {
        id: 2,
        name: "魔术师",
        symbol: "🎩",
        meaning: "意志力，创造力，技能的运用。你拥有实现目标所需的所有工具和能力。",
        keywords: ["意志力", "创造", "技能", "行动"]
    },
    {
        id: 3,
        name: "女祭司",
        symbol: "🌙",
        meaning: "直觉，内在智慧，神秘知识。倾听内心的声音，相信你的直觉。",
        keywords: ["直觉", "智慧", "神秘", "内省"]
    },
    {
        id: 4,
        name: "皇后",
        symbol: "👑",
        meaning: "丰饶，母性，创造力，自然的力量。代表着滋养和生命的繁荣。",
        keywords: ["丰饶", "母性", "创造", "滋养"]
    },
    {
        id: 5,
        name: "皇帝",
        symbol: "⚔️",
        meaning: "权威，结构，控制，父性力量。代表着秩序、稳定和领导能力。",
        keywords: ["权威", "秩序", "控制", "领导"]
    },
    {
        id: 6,
        name: "教皇",
        symbol: "⛪",
        meaning: "传统，精神指导，宗教信仰。寻求智慧的指引和精神上的支持。",
        keywords: ["传统", "指导", "信仰", "智慧"]
    },
    {
        id: 7,
        name: "恋人",
        symbol: "💕",
        meaning: "爱情，关系，选择，和谐。代表着深刻的情感连接和重要的人生选择。",
        keywords: ["爱情", "关系", "选择", "和谐"]
    },
    {
        id: 8,
        name: "战车",
        symbol: "🏇",
        meaning: "胜利，意志力，控制，前进。通过决心和毅力克服障碍。",
        keywords: ["胜利", "意志", "控制", "前进"]
    },
    {
        id: 9,
        name: "力量",
        symbol: "🦁",
        meaning: "内在力量，勇气，耐心，自控。用温柔和智慧驯服内心的野兽。",
        keywords: ["力量", "勇气", "耐心", "自控"]
    },
    {
        id: 10,
        name: "隐者",
        symbol: "🕯️",
        meaning: "内省，寻求真理，独处，精神指导。通过内在的探索找到答案。",
        keywords: ["内省", "真理", "独处", "指导"]
    },
    {
        id: 11,
        name: "命运之轮",
        symbol: "🎡",
        meaning: "命运，变化，循环，机遇。生活中的起伏变化，把握时机。",
        keywords: ["命运", "变化", "循环", "机遇"]
    },
    {
        id: 12,
        name: "正义",
        symbol: "⚖️",
        meaning: "公正，平衡，真相，因果报应。做出公正的判断，承担责任。",
        keywords: ["公正", "平衡", "真相", "责任"]
    },
    {
        id: 13,
        name: "倒吊人",
        symbol: "🙃",
        meaning: "牺牲，等待，新视角，放手。通过放弃获得新的理解和成长。",
        keywords: ["牺牲", "等待", "视角", "放手"]
    },
    {
        id: 14,
        name: "死神",
        symbol: "💀",
        meaning: "转变，结束，重生，释放。旧事物的结束为新开始让路。",
        keywords: ["转变", "结束", "重生", "释放"]
    },
    {
        id: 15,
        name: "节制",
        symbol: "🍃",
        meaning: "平衡，调和，耐心，治愈。寻找生活中的平衡与和谐。",
        keywords: ["平衡", "调和", "耐心", "治愈"]
    },
    {
        id: 16,
        name: "恶魔",
        symbol: "😈",
        meaning: "束缚，诱惑，物质主义，阴影。认识并克服内心的恐惧和限制。",
        keywords: ["束缚", "诱惑", "物质", "阴影"]
    },
    {
        id: 17,
        name: "塔",
        symbol: "🗼",
        meaning: "突然变化，破坏，启示，解放。旧结构的崩塌带来新的可能。",
        keywords: ["变化", "破坏", "启示", "解放"]
    },
    {
        id: 18,
        name: "星星",
        symbol: "⭐",
        meaning: "希望，灵感，治愈，指引。在黑暗中看到光明和希望。",
        keywords: ["希望", "灵感", "治愈", "指引"]
    },
    {
        id: 19,
        name: "月亮",
        symbol: "🌙",
        meaning: "幻象，直觉，恐惧，潜意识。面对内心的恐惧和不确定性。",
        keywords: ["幻象", "直觉", "恐惧", "潜意识"]
    },
    {
        id: 20,
        name: "太阳",
        symbol: "☀️",
        meaning: "成功，喜悦，活力，启蒙。光明、温暖和积极的能量。",
        keywords: ["成功", "喜悦", "活力", "启蒙"]
    },
    {
        id: 21,
        name: "审判",
        symbol: "📯",
        meaning: "重生，觉醒，宽恕，新生。对过去的反思和新的开始。",
        keywords: ["重生", "觉醒", "宽恕", "新生"]
    },
    {
        id: 22,
        name: "世界",
        symbol: "🌍",
        meaning: "完成，成就，圆满，统一。达到目标，获得完整和满足。",
        keywords: ["完成", "成就", "圆满", "统一"]
    }
];

// 综合解读模板
const readingTemplates = {
    positive: [
        "你的塔罗牌显示出积极的能量流动。过去的经历为你奠定了坚实的基础，现在正是行动的好时机，未来充满光明的可能性。",
        "这次占卜揭示了一个成长和转变的旅程。你已经从过去的挑战中学到了宝贵的经验，现在拥有了实现目标的力量。",
        "你的能量场显示出和谐与平衡。过去的努力正在开花结果，现在是收获的时候，未来将带来更多的成功和满足。"
    ],
    challenging: [
        "你的塔罗牌提醒你要保持耐心和坚持。虽然现在可能面临一些挑战，但这些都是成长的机会，未来会更加光明。",
        "这次占卜显示你正处在一个重要的转折点。过去的经历教会了你宝贵的课程，现在需要勇气去面对变化。",
        "你的牌面显示需要更多的内省和反思。相信你的直觉，它会指引你走向正确的方向。"
    ],
    balanced: [
        "你的塔罗牌显示出生活的平衡状态。过去、现在和未来形成了一个和谐的整体，继续保持这种平衡将带来持续的成长。",
        "这次占卜揭示了一个稳定而积极的能量模式。你正在正确的道路上，保持现在的方向将带来预期的结果。",
        "你的能量场显示出智慧和成熟。你已经学会了如何平衡生活的各个方面，这将为你带来长期的成功和幸福。"
    ]
};

// 根据选中的牌生成综合解读
function generateOverallReading(selectedCards) {
    // 简单的算法来确定解读类型
    const positiveCards = [1, 2, 4, 7, 8, 9, 11, 18, 20, 21, 22]; // 积极牌
    const challengingCards = [13, 14, 16, 17, 19]; // 挑战牌
    
    let positiveCount = 0;
    let challengingCount = 0;
    
    selectedCards.forEach(card => {
        if (positiveCards.includes(card.id)) {
            positiveCount++;
        } else if (challengingCards.includes(card.id)) {
            challengingCount++;
        }
    });
    
    let templateType;
    if (positiveCount >= 2) {
        templateType = 'positive';
    } else if (challengingCount >= 2) {
        templateType = 'challenging';
    } else {
        templateType = 'balanced';
    }
    
    const templates = readingTemplates[templateType];
    return templates[Math.floor(Math.random() * templates.length)];
}

// 随机打乱数组
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}