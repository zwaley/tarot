// 游戏状态管理
class TarotGame {
    constructor() {
        this.selectedCards = [];
        this.shuffledCards = [];
        this.currentScreen = 'start';
        this.init();
    }

    init() {
        this.bindEvents();
        this.bindPreviewCards();
        this.showScreen('start');
    }

    bindEvents() {
        // 开始按钮
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startCardSelection();
        });

        // 揭示结果按钮
        document.getElementById('reveal-btn').addEventListener('click', () => {
            this.revealResults();
        });

        // 重新开始按钮
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restart();
        });
    }

    bindPreviewCards() {
        // 为预览卡牌添加点击事件
        document.querySelectorAll('.preview-card').forEach(card => {
            card.addEventListener('click', () => {
                this.startCardSelection();
            });
        });
    }

    showScreen(screenName) {
        // 隐藏所有屏幕
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // 显示指定屏幕
        document.getElementById(screenName + '-screen').classList.add('active');
        this.currentScreen = screenName;
    }

    startCardSelection() {
        // 问题输入是可选的，用户可以选择心中默念或在文本框中输入
        this.showScreen('card-selection');
        this.generateCardDeck();
    }

    generateCardDeck() {
        const cardDeck = document.querySelector('.card-deck');
        cardDeck.innerHTML = '';
        
        // 打乱塔罗牌顺序
        this.shuffledCards = shuffleArray(tarotCards);
        
        // 创建卡牌元素
        this.shuffledCards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'card';
            cardElement.innerHTML = '🔮';
            cardElement.dataset.cardId = card.id;
            
            // 添加点击事件
            cardElement.addEventListener('click', () => {
                this.selectCard(card, cardElement);
            });
            
            // 添加延迟动画效果
            setTimeout(() => {
                cardDeck.appendChild(cardElement);
            }, index * 50);
        });
    }

    selectCard(card, cardElement) {
        if (this.selectedCards.length >= 3) {
            return;
        }

        // 标记卡牌为已选择
        cardElement.classList.add('selected');
        
        // 添加到已选择列表
        this.selectedCards.push(card);
        
        // 在对应位置显示选中的卡牌
        this.displaySelectedCard(card, this.selectedCards.length - 1);
        
        // 检查是否选择了3张牌
        if (this.selectedCards.length === 3) {
            document.getElementById('reveal-btn').disabled = false;
        }
    }

    displaySelectedCard(card, position) {
        const positions = ['past', 'present', 'future'];
        const slot = document.querySelector(`[data-position="${positions[position]}"]`);
        
        // 创建放置的卡牌
        const placedCard = document.createElement('div');
        placedCard.className = 'placed-card';
        placedCard.innerHTML = card.symbol;
        
        slot.appendChild(placedCard);
        slot.classList.add('filled');
    }

    revealResults() {
        this.showScreen('result');
        this.displayResults();
    }

    displayResults() {
        const positions = ['past', 'present', 'future'];
        const positionNames = ['过去', '现在', '未来'];
        
        this.selectedCards.forEach((card, index) => {
            const resultCard = document.querySelector(`.result-card[data-position="${positions[index]}"]`);
            const cardImage = resultCard.querySelector('.card-image');
            const cardName = resultCard.querySelector('.card-name');
            const cardMeaning = resultCard.querySelector('.card-meaning');
            
            // 设置卡牌显示
            setTimeout(() => {
                cardImage.innerHTML = card.symbol;
                cardName.textContent = card.name;
                cardMeaning.textContent = card.meaning;
            }, index * 300);
        });
        
        // 显示综合解读
        setTimeout(() => {
            const overallText = document.getElementById('overall-text');
            overallText.textContent = generateOverallReading(this.selectedCards);
        }, 1000);
    }

    restart() {
        // 重置游戏状态
        this.selectedCards = [];
        this.shuffledCards = [];
        
        // 清空问题输入
        document.getElementById('question').value = '';
        
        // 清空选中的卡牌槽
        document.querySelectorAll('.card-slot').forEach(slot => {
            slot.classList.remove('filled');
            const placedCard = slot.querySelector('.placed-card');
            if (placedCard) {
                placedCard.remove();
            }
        });
        
        // 禁用揭示按钮
        document.getElementById('reveal-btn').disabled = true;
        
        // 返回开始界面
        this.showScreen('start');
    }
}

// 添加一些实用函数
function addSparkleEffect() {
    // 创建闪烁效果
    const sparkles = ['✨', '⭐', '🌟', '💫'];
    
    setInterval(() => {
        if (Math.random() < 0.3) { // 30%的概率
            const sparkle = document.createElement('div');
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'sparkle 2s ease-out forwards';
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }
    }, 3000);
}

// 添加闪烁动画的CSS
function addSparkleCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
}

// 添加音效支持（可选）
function playSound(type) {
    // 这里可以添加音效，但为了简单起见，我们使用简单的提示
    if (type === 'card-select') {
        // 可以添加卡牌选择音效
    } else if (type === 'reveal') {
        // 可以添加揭示结果音效
    }
}

// 添加键盘快捷键支持
function addKeyboardSupport() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const activeScreen = document.querySelector('.screen.active');
            if (activeScreen.id === 'start-screen') {
                document.getElementById('start-btn').click();
            } else if (activeScreen.id === 'card-selection') {
                const revealBtn = document.getElementById('reveal-btn');
                if (!revealBtn.disabled) {
                    revealBtn.click();
                }
            } else if (activeScreen.id === 'result-screen') {
                document.getElementById('restart-btn').click();
            }
        }
    });
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    // 初始化游戏
    const game = new TarotGame();
    
    // 添加特效
    addSparkleCSS();
    addSparkleEffect();
    
    // 添加键盘支持
    addKeyboardSupport();
    
    // 添加页面标题动态效果
    let titleIndex = 0;
    const titles = ['🔮 塔罗牌占卜', '✨ 塔罗牌占卜', '🌟 塔罗牌占卜', '💫 塔罗牌占卜'];
    setInterval(() => {
        document.title = titles[titleIndex];
        titleIndex = (titleIndex + 1) % titles.length;
    }, 2000);
    
    console.log('🔮 塔罗牌占卜游戏已加载完成！');
    console.log('💡 提示：按 Enter 键可以快速进行下一步操作');
});