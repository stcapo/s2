const http = require('http');

const API_BASE = 'http://localhost:8000/api/v1';

function makeRequest(method, path, data) {
  return new Promise((resolve, reject) => {
    const url = new URL(API_BASE + path);
    const options = {
      hostname: url.hostname,
      port: url.port || 8000,
      path: url.pathname,
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(body)); } catch { resolve(body); }
      });
    });
    req.on('error', reject);
    if (data) req.write(JSON.stringify(data));
    req.end();
  });
}

async function seedData() {
  console.log('=== Seeding mock data ===');
  
  // 1. Update questionnaire 1 with questions
  console.log('Updating questionnaire 1...');
  const q1Questions = {
    metadata: {
      questions: [
        { id: 'q1', type: 'single', title: '您对我们产品的整体满意度如何？', required: true, options: [
          { id: 'q1_1', value: 'very_satisfied', label: '非常满意' },
          { id: 'q1_2', value: 'satisfied', label: '满意' },
          { id: 'q1_3', value: 'neutral', label: '一般' },
          { id: 'q1_4', value: 'dissatisfied', label: '不满意' },
          { id: 'q1_5', value: 'very_dissatisfied', label: '非常不满意' }
        ]},
        { id: 'q2', type: 'single', title: '您使用产品的频率是？', required: true, options: [
          { id: 'q2_1', value: 'daily', label: '每天' },
          { id: 'q2_2', value: 'weekly', label: '每周' },
          { id: 'q2_3', value: 'monthly', label: '每月' },
          { id: 'q2_4', value: 'rarely', label: '很少' }
        ]},
        { id: 'q3', type: 'multiple', title: '您最喜欢哪些功能？', required: false, options: [
          { id: 'q3_1', value: 'easy_use', label: '易用性' },
          { id: 'q3_2', value: 'stability', label: '稳定性' },
          { id: 'q3_3', value: 'speed', label: '速度快' },
          { id: 'q3_4', value: 'support', label: '客户支持' }
        ]},
        { id: 'q4', type: 'single', title: '您是否会推荐给他人？', required: true, options: [
          { id: 'q4_1', value: 'definitely', label: '一定会' },
          { id: 'q4_2', value: 'probably', label: '可能会' },
          { id: 'q4_3', value: 'not_sure', label: '不确定' },
          { id: 'q4_4', value: 'probably_not', label: '可能不会' }
        ]}
      ]
    }
  };
  await makeRequest('PUT', '/questionnaires/1', q1Questions);
  
  // 2. Submit responses
  console.log('Submitting responses...');
  const responses = [
    { q1: 'very_satisfied', q2: 'daily', q3: ['easy_use', 'stability'], q4: 'definitely' },
    { q1: 'satisfied', q2: 'weekly', q3: ['speed'], q4: 'probably' },
    { q1: 'very_satisfied', q2: 'daily', q3: ['easy_use', 'speed'], q4: 'definitely' },
    { q1: 'neutral', q2: 'monthly', q3: ['stability'], q4: 'not_sure' },
    { q1: 'satisfied', q2: 'weekly', q3: ['easy_use', 'support'], q4: 'probably' },
    { q1: 'very_satisfied', q2: 'daily', q3: ['easy_use', 'stability', 'speed'], q4: 'definitely' },
    { q1: 'satisfied', q2: 'daily', q3: ['speed'], q4: 'definitely' },
    { q1: 'dissatisfied', q2: 'rarely', q3: [], q4: 'probably_not' },
    { q1: 'satisfied', q2: 'weekly', q3: ['stability', 'support'], q4: 'probably' },
    { q1: 'very_satisfied', q2: 'daily', q3: ['easy_use'], q4: 'definitely' },
  ];
  
  for (let i = 0; i < responses.length; i++) {
    const r = responses[i];
    await makeRequest('POST', '/responses', {
      questionnaireId: 1,
      respondentId: i + 2,
      answers: [
        { questionId: 'q1', value: r.q1 },
        { questionId: 'q2', value: r.q2 },
        { questionId: 'q3', value: r.q3 },
        { questionId: 'q4', value: r.q4 }
      ],
      completionTimeSeconds: 60 + Math.floor(Math.random() * 120)
    });
    console.log(`  Response ${i + 1} submitted`);
  }
  
  // 3. Create users
  console.log('Creating users...');
  const names = ['张伟', '李娜', '王强', '刘洋', '陈静', '杨帆', '赵敏', '周杰', '吴昊', '郑华',
                 '孙丽', '马军', '胡明', '朱琳', '林峰', '何欢', '罗刚', '梁爽', '宋涛', '谢婷'];
  const depts = ['技术部', '产品部', '运营部', '市场部', '人事部'];
  const roles = ['user', 'user', 'user', 'admin', 'respondent'];
  
  for (let i = 0; i < 20; i++) {
    try {
      await makeRequest('POST', '/users', {
        username: `user${i + 10}`,
        email: `user${i + 10}@example.com`,
        password: 'Password123!',
        fullName: names[i],
        department: depts[i % 5],
        role: roles[i % 5]
      });
      console.log(`  User ${names[i]} created`);
    } catch (e) {
      console.log(`  User ${names[i]} skipped (may exist)`);
    }
  }
  
  console.log('=== Done ===');
}

seedData().catch(console.error);

