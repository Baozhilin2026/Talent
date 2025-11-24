// 天赋类型定义
const TALENT_TYPES = [
    '语言', '逻辑-算数', '空间', '内省', '人际',
    '身体-动觉', '音乐', '自然', '创造', '美学'
];

// 40道测试题目 (10种天赋 × 4题)
const QUESTIONS = [
    // 语言天赋 (4题)
    {
        id: 1,
        talent: '语言',
        text: '我能轻松记住并使用新词汇',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 2,
        talent: '语言',
        text: '我喜欢阅读各种类型的书籍',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 3,
        talent: '语言',
        text: '我擅长解释复杂的概念让别人理解',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 4,
        talent: '语言',
        text: '我对学习新语言有浓厚兴趣',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 逻辑-算数天赋 (4题)
    {
        id: 5,
        talent: '逻辑-算数',
        text: '解决数学问题对我来说很容易',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 6,
        talent: '逻辑-算数',
        text: '我喜欢分析数据和寻找规律',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 7,
        talent: '逻辑-算数',
        text: '我擅长制定详细的计划和策略',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 8,
        talent: '逻辑-算数',
        text: '我能快速理解复杂的逻辑关系',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 空间天赋 (4题)
    {
        id: 9,
        talent: '空间',
        text: '我能轻松想象物体的三维结构',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 10,
        talent: '空间',
        text: '阅读地图对我来说很容易',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 11,
        talent: '空间',
        text: '我擅长拼图和空间推理游戏',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 12,
        talent: '空间',
        text: '我能在不看地图的情况下记住路线',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 内省天赋 (4题)
    {
        id: 13,
        talent: '内省',
        text: '我经常反思自己的感受和想法',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 14,
        talent: '内省',
        text: '我清楚自己的优点和缺点',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 15,
        talent: '内省',
        text: '我喜欢独处思考问题',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 16,
        talent: '内省',
        text: '我能自我激励并设定个人目标',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 人际天赋 (4题)
    {
        id: 17,
        talent: '人际',
        text: '我擅长理解他人的情绪',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 18,
        talent: '人际',
        text: '我喜欢在团队中工作',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 19,
        talent: '人际',
        text: '我擅长调解冲突和解决人际问题',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 20,
        talent: '人际',
        text: '我很容易与陌生人建立联系',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 身体-动觉天赋 (4题)
    {
        id: 21,
        talent: '身体-动觉',
        text: '我擅长需要协调的体育活动',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 22,
        talent: '身体-动觉',
        text: '我喜欢动手制作东西',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 23,
        talent: '身体-动觉',
        text: '我能快速学会新的身体技能',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 24,
        talent: '身体-动觉',
        text: '我经常保持活跃，不喜欢长时间坐着',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 音乐天赋 (4题)
    {
        id: 25,
        talent: '音乐',
        text: '我对音调和节奏很敏感',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 26,
        talent: '音乐',
        text: '我喜欢唱歌或演奏乐器',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 27,
        talent: '音乐',
        text: '我能记住并识别不同的旋律',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 28,
        talent: '音乐',
        text: '音乐对我的情绪有很大影响',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 自然天赋 (4题)
    {
        id: 29,
        talent: '自然',
        text: '我喜欢户外活动和探索自然',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 30,
        talent: '自然',
        text: '我能识别不同的植物和动物',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 31,
        talent: '自然',
        text: '我关心环境问题和可持续发展',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 32,
        talent: '自然',
        text: '我对天气和自然现象感兴趣',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 创造天赋 (4题)
    {
        id: 33,
        talent: '创造',
        text: '我经常有新的想法和创意',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 34,
        talent: '创造',
        text: '我喜欢尝试新的方法解决问题',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 35,
        talent: '创造',
        text: '我擅长将不同的想法结合起来',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 36,
        talent: '创造',
        text: '我喜欢从事艺术或创意项目',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },

    // 美学天赋 (4题)
    {
        id: 37,
        talent: '美学',
        text: '我对美的事物很敏感',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 38,
        talent: '美学',
        text: '我注重环境的美观和整洁',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 39,
        talent: '美学',
        text: '我喜欢欣赏艺术作品和设计',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    },
    {
        id: 40,
        talent: '美学',
        text: '我对色彩和设计搭配有良好的感觉',
        options: [
            { text: '非常不符合', score: 0 },
            { text: '不太符合', score: 1 },
            { text: '比较符合', score: 2 },
            { text: '非常符合', score: 3 }
        ]
    }
];

// 应用状态
const state = {
    currentQuestionIndex: 0,
    answers: {},
    scores: {}
};

// DOM元素
const welcomeScreen = document.getElementById('welcome-screen');
const testScreen = document.getElementById('test-screen');
const resultsScreen = document.getElementById('results-screen');
const startTestBtn = document.getElementById('start-test');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-test');
const currentQuestionEl = document.getElementById('current-question');
const progressBarEl = document.getElementById('progress-bar');
const questionContainerEl = document.getElementById('question-container');
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const resultsSummaryEl = document.getElementById('results-summary');

// 初始化应用
function init() {
    // 事件监听器
    startTestBtn.addEventListener('click', startTest);
    prevBtn.addEventListener('click', goToPreviousQuestion);
    nextBtn.addEventListener('click', goToNextQuestion);
    submitBtn.addEventListener('click', showResults);
    restartBtn.addEventListener('click', restartTest);
}

// 开始测试
function startTest() {
    welcomeScreen.classList.add('hidden');
    testScreen.classList.remove('hidden');
    renderQuestion();
}

// 渲染当前问题
function renderQuestion() {
    const question = QUESTIONS[state.currentQuestionIndex];
    currentQuestionEl.textContent = question.id;
    questionTextEl.textContent = question.text;
    optionsContainerEl.innerHTML = '';

    // 更新进度条
    const progress = ((state.currentQuestionIndex + 1) / QUESTIONS.length) * 100;
    progressBarEl.style.width = `${progress}%`;

    // 创建选项
    question.options.forEach((option, index) => {
            const optionEl = document.createElement('div');
            optionEl.className = 'option flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors';
            optionEl.innerHTML = `
                <input type="radio" name="question-${question.id}" id="option-${question.id}-${index}" value="${option.score}" class="w-5 h-5 text-primary focus:ring-primary mr-3">
                <label for="option-${question.id}-${index}" class="cursor-pointer flex-1">${option.text}</label>
            `;
            
            // 如果之前选择过这个选项，设置为选中状态
            if (state.answers[question.id] === option.score.toString()) {
                optionEl.querySelector('input').checked = true;
            }
            
            optionEl.addEventListener('click', () => {
                // 选中当前选项
                optionEl.querySelector('input').checked = true;
                // 保存答案
                state.answers[question.id] = option.score.toString();
            });
            
            optionsContainerEl.appendChild(optionEl);
        });
    }

    // 前往上一题
    function goToPreviousQuestion() {
        if (state.currentQuestionIndex > 0) {
            state.currentQuestionIndex--;
            renderQuestion();
            updateNavigationButtons();
        }
    }

    // 前往下一题
    function goToNextQuestion() {
        if (state.currentQuestionIndex < QUESTIONS.length - 1) {
            // 检查是否已回答当前问题
            if (!state.answers[QUESTIONS[state.currentQuestionIndex].id]) {
                alert('请选择一个选项后再继续');
                return;
            }
            
            state.currentQuestionIndex++;
            renderQuestion();
            updateNavigationButtons();
        }
    }

    // 更新导航按钮状态
    function updateNavigationButtons() {
        // 第一题时禁用上一题按钮
        prevBtn.disabled = state.currentQuestionIndex === 0;
        
        // 最后一题时显示提交按钮，隐藏下一题按钮
        if (state.currentQuestionIndex === QUESTIONS.length - 1) {
            nextBtn.classList.add('hidden');
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
    }

    // 计算得分
    function calculateScores() {
        // 初始化所有天赋类型的得分为0
        TALENT_TYPES.forEach(talent => {
            state.scores[talent] = 0;
        });
        
        // 计算每个天赋类型的总分
        QUESTIONS.forEach(question => {
            if (state.answers[question.id]) {
                state.scores[question.talent] += parseInt(state.answers[question.id]);
            }
        });
    }

    // 显示结果
    function showResults() {
        // 检查是否回答了所有问题
        if (Object.keys(state.answers).length !== QUESTIONS.length) {
            alert('请回答所有问题后再提交');
            return;
        }
        
        // 计算得分
        calculateScores();
        
        // 隐藏测试界面，显示结果界面
        testScreen.classList.add('hidden');
        resultsScreen.classList.remove('hidden');
        
        // 渲染结果摘要
        renderResultsSummary();
        
        // 创建柱状图
        createBarChart();
    }

    // 渲染结果摘要
    function renderResultsSummary() {
        // 获取排序后的天赋得分
        const sortedTalents = [...TALENT_TYPES].sort((a, b) => state.scores[b] - state.scores[a]);
        
        // 获取最高和最低天赋
        const topTalent = sortedTalents[0];
        const bottomTalent = sortedTalents[sortedTalents.length - 1];
        
        // 创建结果HTML
        let summaryHTML = `
            <div class="mb-8">
                <h3 class="text-xl font-bold mb-4">你的天赋概况</h3>
                <p class="mb-4">根据你的回答，我们发现你的主要天赋优势和待发展领域如下：</p>
                
                <div class="grid md:grid-cols-2 gap-6 mb-6">
                    <div class="bg-green-50 p-4 rounded-lg border border-green-100">
                        <h4 class="font-bold text-green-700 mb-2">最强天赋</h4>
                        <p class="text-lg">${topTalent} - 得分: ${state.scores[topTalent]}</p>
                    </div>
                    
                    <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                        <h4 class="font-bold text-yellow-700 mb-2">待发展天赋</h4>
                        <p class="text-lg">${bottomTalent} - 得分: ${state.scores[bottomTalent]}</p>
                    </div>
                </div>
            </div>
            
            <div class="mb-6">
                <h3 class="text-xl font-bold mb-4">天赋详细得分</h3>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        `;
        
        // 添加每个天赋的得分
        TALENT_TYPES.forEach(talent => {
            summaryHTML += `
                <div class="bg-gray-50 p-3 rounded-lg text-center">
                    <div class="font-medium text-sm mb-1">${talent}</div>
                    <div class="text-lg font-bold text-primary">${state.scores[talent]}</div>
                </div>
            `;
        });
        
        summaryHTML += `
                </div>
            </div>
        `;
        
        // 添加解释
        summaryHTML += `
            <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <h3 class="text-xl font-bold mb-2">结果解释</h3>
                <p class="text-neutral">
                    每个天赋类型最高得分为12分（4题×3分）。得分越高，表示你在该领域可能具有更强的天赋潜力。
                    这只是一个初步评估，可以帮助你了解自己的潜在优势领域。
                </p>
            </div>
        `;
        
        resultsSummaryEl.innerHTML = summaryHTML;
    }

    // 创建柱状图
    function createBarChart() {
        const ctx = document.getElementById('talent-chart').getContext('2d');
        
        // 准备数据
        const labels = TALENT_TYPES;
        const data = TALENT_TYPES.map(talent => state.scores[talent]);
        const backgroundColors = [
            'rgba(79, 70, 229, 0.7)', // primary
            'rgba(16, 185, 129, 0.7)', // secondary
            'rgba(245, 158, 11, 0.7)', // accent
            'rgba(239, 68, 68, 0.7)',
            'rgba(139, 92, 246, 0.7)',
            'rgba(236, 72, 153, 0.7)',
            'rgba(20, 184, 166, 0.7)',
            'rgba(251, 191, 36, 0.7)',
            'rgba(99, 102, 241, 0.7)',
            'rgba(249, 115, 22, 0.7)'
        ];
        
        // 创建图表
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: '天赋得分',
                    data: data,
                    backgroundColor: backgroundColors,
                    borderColor: backgroundColors.map(color => color.replace('0.7', '1')),
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `得分: ${context.raw}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 12,
                        ticks: {
                            stepSize: 3
                        }
                    }
                }
            }
        });
    }

    // 重新开始测试
    function restartTest() {
        // 重置状态
        state.currentQuestionIndex = 0;
        state.answers = {};
        state.scores = {};
        
        // 隐藏结果界面，显示测试界面
        resultsScreen.classList.add('hidden');
        testScreen.classList.remove('hidden');
        
        // 重新渲染第一题
        renderQuestion();
        updateNavigationButtons();
    }

    // 初始化应用
    document.addEventListener('DOMContentLoaded', init);