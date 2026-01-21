// 湿疹药膏数据库
const ointmentDatabase = {
    acute: {
        stage: "急性期湿疹",
        description: "特征：剧烈瘙痒、红斑、水疱、渗液、糜烂",
        treatmentPrinciple: "治疗原则：抗炎、收敛、预防感染",
        recommendations: [
            {
                name: "氧化锌软膏",
                usage: "每日2-3次，薄涂于患处",
                purpose: "收敛、保护、促进愈合",
                note: "安全，可用于有渗液的部位",
                warning: ""
            },
            {
                name: "硼酸溶液（3%）",
                usage: "湿敷，每次15-20分钟，每日2-3次",
                purpose: "收敛、轻度抗菌、清洁",
                note: "注意浓度，避免大面积长期使用",
                warning: "大面积湿敷可能导致硼酸中毒"
            },
            {
                name: "夫西地酸乳膏 + 弱效激素",
                usage: "每日2次，先涂夫西地酸，15分钟后涂激素",
                purpose: "抗感染 + 抗炎",
                note: "适用于有感染迹象的情况",
                warning: "需医生判断是否感染"
            }
        ],
        generalAdvice: [
            "保持患处干燥清洁，避免搔抓",
            "穿宽松、透气的棉质衣物",
            "避免热水烫洗，水温控制在32-37°C",
            "饮食清淡，避免辛辣刺激食物"
        ]
    },
    
    subacute: {
        stage: "亚急性期湿疹",
        description: "特征：瘙痒减轻、红肿消退、结痂、鳞屑、少量渗液",
        treatmentPrinciple: "治疗原则：抗炎、促进愈合、保湿",
        recommendations: [
            {
                name: "糠酸莫米松乳膏（艾洛松）",
                usage: "每日1次，薄涂一层",
                purpose: "中效激素，抗炎、止痒",
                note: "连续使用不超过2周",
                warning: "不用于面部和皮肤褶皱处"
            },
            {
                name: "丁酸氢化可的松乳膏",
                usage: "每日2次",
                purpose: "弱效激素，安全性较好",
                note: "可用于儿童和面部（短期）",
                warning: "面部使用不超过1周"
            },
            {
                name: "保湿霜（如凡士林、丝塔芙）",
                usage: "每日3-5次，随时涂抹",
                purpose: "修复皮肤屏障，减少水分流失",
                note: "选择不含香精、防腐剂的产品",
                warning: ""
            }
        ],
        generalAdvice: [
            "激素药膏与保湿霜间隔30分钟使用",
            "洗澡后3分钟内涂抹保湿霜",
            "避免过度清洁，每日沐浴1次即可",
            "注意观察皮肤反应，如有不适及时停药"
        ]
    },
    
    chronic: {
        stage: "慢性期湿疹",
        description: "特征：皮肤增厚、苔藓样变、色素沉着、干燥、皲裂",
        treatmentPrinciple: "治疗原则：强效抗炎、止痒、修复屏障",
        recommendations: [
            {
                name: "丙酸氟替卡松乳膏",
                usage: "每日1-2次",
                purpose: "强效激素，快速控制炎症",
                note: "短期使用（一般1周内）",
                warning: "需医生指导，不自行使用"
            },
            {
                name: "他克莫司软膏/吡美莫司乳膏",
                usage: "每日2次",
                purpose: "钙调神经磷酸酶抑制剂",
                note: "非激素，用于激素无效或禁忌的情况",
                warning: "初期可能有烧灼感，价格较贵"
            },
            {
                name: "尿素软膏/水杨酸软膏",
                usage: "每日2-3次",
                purpose: "软化角质、保湿",
                note: "帮助药物渗透，改善皮肤厚度",
                warning: "皲裂处慎用水杨酸"
            }
        ],
        generalAdvice: [
            "可能需要封包治疗（医生指导下）",
            "坚持长期保湿，每日多次",
            "避免搔抓，剪短指甲",
            "考虑光疗等物理治疗（医院进行）"
        ]
    }
};

// 症状选择函数
function selectSymptom(stage) {
    // 1. 获取数据
    const data = ointmentDatabase[stage];
    
    // 2. 隐藏症状选择区域
    document.querySelector('.symptom-section').style.display = 'none';
    
    // 3. 显示结果区域
    const resultSection = document.getElementById('result-section');
    resultSection.style.display = 'block';
    
    // 4. 构建推荐内容HTML
    let html = `
        <div class="stage-info">
            <h3>${data.stage}</h3>
            <p class="stage-description">${data.description}</p>
            <p class="treatment-principle"><strong>${data.treatmentPrinciple}</strong></p>
        </div>
        
        <h4>💊 具体推荐方案：</h4>
    `;
    
    // 添加每个药膏的卡片
    data.recommendations.forEach((item, index) => {
        html += `
        <div class="recommendation-card">
            <h4>${index + 1}. ${item.name}</h4>
            <p><strong>用法：</strong>${item.usage}</p>
            <p><strong>主要作用：</strong>${item.purpose}</p>
            <p><strong>注意事项：</strong>${item.note}</p>
            ${item.warning ? `<p class="warning"><strong>⚠️ 警告：</strong>${item.warning}</p>` : ''}
        </div>
        `;
    });
    
    // 添加一般建议
    html += `
        <div class="general-advice">
            <h4>📝 一般护理建议：</h4>
            <ul>
                ${data.generalAdvice.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>
        
        <div class="next-steps">
            <h4>🔄 后续步骤：</h4>
            <p>如果使用3-5天后症状无改善或加重，建议：</p>
            <ol>
                <li>咨询皮肤科医生</li>
                <li>考虑更换治疗方案</li>
                <li>排除其他皮肤疾病可能</li>
            </ol>
        </div>
    `;
    
    // 5. 将HTML插入到页面中
    document.getElementById('recommendation-content').innerHTML = html;
    
    // 6. 滚动到结果区域
    resultSection.scrollIntoView({ behavior: 'smooth' });
}

// 返回函数
function goBack() {
    document.querySelector('.symptom-section').style.display = 'block';
    document.getElementById('result-section').style.display = 'none';
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 常见问题展开/收起功能
document.addEventListener('DOMContentLoaded', function() {
    // 为所有FAQ问题添加点击事件
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            // 切换显示/隐藏
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            } else {
                answer.style.display = 'block';
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            }
        });
    });
    
    // 点击卡片也可以选择症状
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', function() {
            const stage = this.id.replace('-card', '');
            selectSymptom(stage);
            
            // 添加选中效果
            document.querySelectorAll('.card').forEach(c => {
                c.classList.remove('selected');
            });
            this.classList.add('selected');
        });
    });
});

// 搜索功能（简化版）
function searchFAQ() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        const searchTerm = searchInput.value.toLowerCase();
        
        // 简单的关键词匹配
        const faqMap = {
            '激素': '激素药膏安全吗？能用多久？',
            '洗澡': '湿疹期间可以洗澡吗？',
            '饮食': '湿疹需要忌口吗？',
            '保湿': '保湿霜怎么选？',
            '传染': '湿疹会传染吗？'
        };
        
        for (const [keyword, question] of Object.entries(faqMap)) {
            if (searchTerm.includes(keyword)) {
                alert(`你可能想问：${question}\n请查看下方常见问题部分。`);
                break;
            }
        }
    }
}