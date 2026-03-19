/*
 * Claude爱心收集游戏 - JavaScript逻辑
 * 由Claude AI辅助编写，包含完整的游戏功能和交互
 */

// 游戏状态变量
let score = 0;
let target = 10;
let claudeHelpCount = 5; // 初始Claude帮助次数
let heartCount = 0; // 当前爱心数量
const maxHearts = 20; // 最大爱心数量限制

// DOM元素引用
const scoreElement = document.getElementById('score');
const targetElement = document.getElementById('target');
const claudeHelpElement = document.getElementById('claude-help');
const heartsContainer = document.getElementById('heartsContainer');
const addHeartBtn = document.getElementById('addHeartBtn');
const claudeHelpBtn = document.getElementById('claudeHelpBtn');
const resetBtn = document.getElementById('resetBtn');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messageArea = document.querySelector('.messages');
const victoryModal = document.getElementById('victoryModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const specialMessageElement = document.getElementById('specialMessage');
const shareBtn = document.getElementById('shareBtn');

// Claude生成的情话库
const loveMessages = [
    "你是我代码中最完美的bug，让我无法停止思考你",
    "如果爱情是编程语言，那你就是我唯一想掌握的语法",
    "我的世界因你而编译成功，你是我的终身运行时",
    "你就像最优雅的算法，复杂度再高也值得我探索",
    "我对你的思念就像无限循环，没有终止条件",
    "你是我的Git提交，每一次心跳都是新的版本",
    "如果生命是一场调试，你就是我最美的断点",
    "你的微笑像是最干净的代码，让我一眼就爱上",
    "我们之间的感情不需要注释，因为彼此都懂",
    "你是我人生项目中最成功的功能实现"
];

// Claude提供的编程帮助提示
const claudeHelpMessages = [
    "Claude建议：试试用CSS动画让爱心飘动起来",
    "Claude提示：可以添加声音效果增强游戏体验",
    "Claude提醒：记得在移动端测试响应式布局",
    "Claude优化：我帮你重构了游戏得分逻辑",
    "Claude建议：添加本地存储保存游戏进度",
    "Claude提示：使用事件委托优化爱心点击性能",
    "Claude提醒：添加键盘快捷键支持",
    "Claude优化：我帮你改进了颜色搭配方案"
];

// 初始化游戏
function initGame() {
    updateUI();
    generateInitialHearts(5); // 初始生成5个爱心

    // 添加事件监听器
    addHeartBtn.addEventListener('click', addRandomHeart);
    claudeHelpBtn.addEventListener('click', requestClaudeHelp);
    resetBtn.addEventListener('click', resetGame);
    sendBtn.addEventListener('click', sendMessage);
    closeModalBtn.addEventListener('click', closeVictoryModal);
    shareBtn.addEventListener('click', shareToWechat);

    // 按Enter发送消息
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // 预加载一些Claude消息
    addClaudeMessage("你好！我是Claude AI，我正在帮助你的男朋友学习编程。这个游戏展示了我们合作的结果！");
    addUserMessage("这个游戏的爱心动画和游戏逻辑都是在Claude的帮助下完成的！");
}

// 更新UI显示
function updateUI() {
    scoreElement.textContent = score;
    targetElement.textContent = target;
    claudeHelpElement.textContent = claudeHelpCount;
}

// 生成初始爱心
function generateInitialHearts(count) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            addRandomHeart();
        }, i * 300); // 错开生成时间
    }
}

// 添加随机位置的爱心
function addRandomHeart() {
    if (heartCount >= maxHearts) {
        alert(`最多只能有${maxHearts}个爱心同时存在！先收集一些吧~`);
        return;
    }

    const containerRect = heartsContainer.getBoundingClientRect();
    const x = Math.random() * (containerRect.width - 60) + 10;
    const y = Math.random() * (containerRect.height - 60) + 10;

    createHeart(x, y);
    heartCount++;
}

// 创建爱心元素（由Claude辅助编写的核心函数）
function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    // 随机颜色和大小 - Claude建议的颜色方案
    const colors = ['#ff6b6b', '#ff9ff3', '#f368e0', '#00d2d3', '#54a0ff', '#5f27cd'];
    const size = Math.random() * 30 + 20; // 20-50px

    heart.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    // 添加轻微浮动动画
    heart.style.animation = `float ${2 + Math.random() * 3}s ease-in-out infinite alternate`;

    // 创建浮动动画关键帧
    if (!document.querySelector('#floatAnimation')) {
        const style = document.createElement('style');
        style.id = 'floatAnimation';
        style.textContent = `
            @keyframes float {
                from { transform: rotate(45deg) translateY(0px); }
                to { transform: rotate(45deg) translateY(-10px); }
            }
        `;
        document.head.appendChild(style);
    }

    // 点击事件 - 收集爱心
    heart.addEventListener('click', () => {
        collectHeart(heart);
    });

    // 右键点击可以移除爱心（Claude建议的额外功能）
    heart.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        heart.remove();
        heartCount--;
        addClaudeMessage("检测到右键点击！Claude建议：长按爱心可以查看详细信息（功能待实现）");
        return false;
    });

    heartsContainer.appendChild(heart);
    return heart;
}

// 收集爱心（Claude协助设计的游戏逻辑）
function collectHeart(heartElement) {
    // 播放收集动画
    heartElement.classList.add('collected');

    // 更新分数
    score++;
    scoreElement.textContent = score;
    heartCount--;

    // 添加分数增加动画
    const scoreAnimation = document.createElement('div');
    scoreAnimation.className = 'score-animation';
    scoreAnimation.textContent = '+1';
    scoreAnimation.style.position = 'absolute';
    scoreAnimation.style.left = `${heartElement.offsetLeft}px`;
    scoreAnimation.style.top = `${heartElement.offsetTop}px`;
    scoreAnimation.style.color = '#ff6b6b';
    scoreAnimation.style.fontWeight = 'bold';
    scoreAnimation.style.fontSize = '20px';
    scoreAnimation.style.pointerEvents = 'none';
    scoreAnimation.style.zIndex = '100';

    document.body.appendChild(scoreAnimation);

    // 动画效果
    scoreAnimation.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-30px)', opacity: 0 }
    ], {
        duration: 1000,
        easing: 'ease-out'
    });

    setTimeout(() => {
        scoreAnimation.remove();
    }, 1000);

    // 检查是否达到目标
    if (score >= target) {
        setTimeout(showVictoryMessage, 500);
    }

    // 30%概率显示Claude的情话
    if (Math.random() > 0.7) {
        setTimeout(() => {
            showRandomLoveMessage();
        }, 300);
    }

    // 1秒后移除爱心
    setTimeout(() => {
        if (heartElement.parentNode) {
            heartElement.remove();
        }
    }, 1000);
}

// 显示随机情话
function showRandomLoveMessage() {
    const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    addClaudeMessage(randomMessage);
}

// 请求Claude帮助
function requestClaudeHelp() {
    if (claudeHelpCount <= 0) {
        alert('今天的Claude帮助次数已用完！明天再来吧~');
        return;
    }

    claudeHelpCount--;
    claudeHelpElement.textContent = claudeHelpCount;

    // 显示Claude的帮助提示
    const helpMessage = claudeHelpMessages[Math.floor(Math.random() * claudeHelpMessages.length)];
    addClaudeMessage(helpMessage);

    // 额外生成2个爱心作为帮助
    setTimeout(() => {
        addRandomHeart();
        setTimeout(() => {
            addRandomHeart();
        }, 300);
    }, 500);

    // 添加帮助动画效果
    claudeHelpBtn.style.animation = 'helpPulse 0.5s ease';
    setTimeout(() => {
        claudeHelpBtn.style.animation = '';
    }, 500);

    // 创建帮助动画关键帧
    if (!document.querySelector('#helpAnimation')) {
        const style = document.createElement('style');
        style.id = 'helpAnimation';
        style.textContent = `
            @keyframes helpPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
}

// 重置游戏
function resetGame() {
    if (!confirm('确定要重新开始游戏吗？当前进度将会丢失。')) {
        return;
    }

    // 重置状态
    score = 0;
    claudeHelpCount = 5;
    heartCount = 0;

    // 清空爱心容器
    heartsContainer.innerHTML = '';

    // 更新UI
    updateUI();

    // 生成初始爱心
    generateInitialHearts(5);

    // 添加重置消息
    addUserMessage('游戏已重置！让我们重新开始收集爱心吧！');
    addClaudeMessage('游戏已重置！Claude会继续帮助你优化代码和游戏体验！');
}

// 发送消息
function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) {
        alert('请输入消息内容！');
        return;
    }

    addUserMessage(message);
    messageInput.value = '';

    // 模拟Claude回复（随机概率）
    if (Math.random() > 0.5) {
        setTimeout(() => {
            const responses = [
                "很有趣的想法！",
                "这个功能可以考虑添加到游戏中！",
                "需要我帮你实现这个功能吗？",
                "很好的建议！Claude会记下来",
                "用户反馈收到！继续优化中..."
            ];
            addClaudeMessage(responses[Math.floor(Math.random() * responses.length)]);
        }, 1000);
    }

    // 滚动到最新消息
    messageArea.scrollTop = messageArea.scrollHeight;
}

// 添加Claude消息
function addClaudeMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message claude-message';
    messageDiv.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="content">
            <strong>Claude助手：</strong>
            <p>${text}</p>
            <small class="timestamp">由Claude生成 · ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</small>
        </div>
    `;

    messageArea.appendChild(messageDiv);
    messageArea.scrollTop = messageArea.scrollHeight;
}

// 添加用户消息
function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="avatar">👨‍💻</div>
        <div class="content">
            <strong>程序员男友：</strong>
            <p>${text}</p>
            <small class="timestamp">用户输入 · ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</small>
        </div>
    `;

    messageArea.appendChild(messageDiv);
    messageArea.scrollTop = messageArea.scrollHeight;
}

// 显示胜利消息
function showVictoryMessage() {
    // 生成特别情话
    const specialMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    specialMessageElement.textContent = specialMessage;

    // 显示模态框
    victoryModal.style.display = 'flex';

    // 添加庆祝效果
    createConfetti();

    // 播放胜利音效（如果支持）
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        playVictorySound(audioContext);
    } catch (e) {
        console.log('音频上下文不支持，跳过音效');
    }

    // 更新目标（增加难度）
    target = Math.floor(target * 1.5);
    targetElement.textContent = target;

    // 恢复Claude帮助次数
    claudeHelpCount += 3;
    claudeHelpElement.textContent = claudeHelpCount;

    addClaudeMessage(`恭喜达到目标！新目标：${target}个爱心。Claude帮助次数已恢复+3！`);
}

// 创建彩色纸屑效果
function createConfetti() {
    const colors = ['#ff6b6b', '#ff9ff3', '#54a0ff', '#5f27cd', '#1dd1a1', '#ff9f43'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '9999';
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.top = '-10px';
        confetti.style.pointerEvents = 'none';

        document.body.appendChild(confetti);

        // 动画
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight}px) rotate(${360 + Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });

        animation.onfinish = () => confetti.remove();
    }
}

// 播放胜利音效
function playVictorySound(audioContext) {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        // 静默失败
    }
}

// 关闭胜利模态框
function closeVictoryModal() {
    victoryModal.style.display = 'none';
}

// 分享到微信
function shareToWechat() {
    // 生成分享内容
    const shareText = `我在学习编程，用Claude AI辅助创建了一个爱心收集游戏！\n` +
                     `已经收集了 ${score} 颗爱心，目标 ${target} 颗！\n` +
                     `游戏链接：${window.location.href}\n` +
                     `#Claude辅助编程 #爱心游戏 #程序员浪漫`;

    // 尝试使用Web Share API
    if (navigator.share) {
        navigator.share({
            title: 'Claude爱心收集游戏',
            text: shareText,
            url: window.location.href,
        })
        .then(() => addUserMessage('已分享游戏到微信！'))
        .catch(() => fallbackShare(shareText));
    } else {
        fallbackShare(shareText);
    }
}

// 备用分享方法
function fallbackShare(shareText) {
    // 复制到剪贴板
    navigator.clipboard.writeText(shareText)
        .then(() => {
            alert('分享内容已复制到剪贴板！\n请打开微信粘贴分享给好友。');
            addUserMessage('游戏链接已复制，可以分享到微信了！');
        })
        .catch(() => {
            // 终极备用方案
            prompt('请复制以下内容分享到微信：', shareText);
        });
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);

// 添加一些额外功能：键盘快捷键
document.addEventListener('keydown', (e) => {
    // 空格键添加爱心
    if (e.code === 'Space' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        addRandomHeart();
    }

    // H键请求Claude帮助
    if (e.code === 'KeyH' && e.ctrlKey) {
        e.preventDefault();
        requestClaudeHelp();
    }

    // R键重置游戏
    if (e.code === 'KeyR' && e.ctrlKey) {
        e.preventDefault();
        resetGame();
    }
});

// 添加页面可见性变化监听（Claude建议的优化）
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // 页面重新可见时，添加欢迎消息
        addClaudeMessage('欢迎回来！游戏已自动恢复。');
    }
});

// 添加游戏说明提示（首次加载）
setTimeout(() => {
    addClaudeMessage('游戏提示：点击爱心收集它们，达到目标数量即可获胜！');
    addClaudeMessage('试试点击"请求Claude帮助"按钮，我会给你一些编程建议！');
}, 2000);