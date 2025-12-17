# Mock Data Strategy & Injection Points

## 1. MOCK DATA LIBRARY STRUCTURE

```
libs/mock-data/
├── src/
│   ├── factories/
│   │   ├── user.factory.ts              # User generation
│   │   ├── questionnaire.factory.ts     # Survey templates
│   │   ├── response.factory.ts          # Response data
│   │   ├── analytics.factory.ts         # Pre-computed stats
│   │   └── index.ts                     # Export all factories
│   │
│   ├── generators/
│   │   ├── chinese-names.ts             # 500+ realistic Chinese names
│   │   ├── chinese-text.ts              # Chinese descriptions, questions
│   │   ├── realistic-responses.ts       # Varied answer types
│   │   ├── timestamps.ts                # Realistic submission times
│   │   └── index.ts
│   │
│   ├── seeds/
│   │   ├── seed-users.ts                # Populate user_service
│   │   ├── seed-questionnaires.ts       # Populate questionnaire_service
│   │   ├── seed-responses.ts            # Populate response_service
│   │   ├── seed-analytics.ts            # Pre-compute analytics
│   │   └── index.ts
│   │
│   ├── data/
│   │   ├── chinese-names.json           # 500 names
│   │   ├── survey-templates.json        # 50 questionnaire templates
│   │   ├── response-patterns.json       # Realistic response distributions
│   │   └── departments.json             # Organization structure
│   │
│   └── index.ts
│
├── package.json
└── tsconfig.json
```

## 2. MOCK DATA VOLUMES

### Users (500 total)
```
- 50 Admins (system administrators)
- 100 Researchers (questionnaire creators)
- 150 Respondents (survey takers)
- 200 Guests (anonymous respondents)

Distribution:
  - Departments: 10 (HR, IT, Finance, Marketing, etc.)
  - Roles: 5 (admin, researcher, respondent, guest, auditor)
  - Status: 95% active, 5% inactive
```

### Questionnaires (50 templates)
```
Categories:
  - 10 Education surveys (student satisfaction, course feedback)
  - 10 Health surveys (wellness, mental health, fitness)
  - 10 Satisfaction surveys (product, service, workplace)
  - 10 Research surveys (academic, behavioral, demographic)
  - 10 HR surveys (engagement, culture, retention)

Per questionnaire:
  - 5-50 questions (varied types)
  - 100-10,000 responses
  - 30-90 days of submission history
```

### Responses (100,000+ total)
```
Distribution per questionnaire:
  - Small survey: 100-500 responses
  - Medium survey: 500-2,000 responses
  - Large survey: 2,000-10,000 responses

Response types:
  - Text answers: 30% (varied Chinese text)
  - Single choice: 40% (realistic distributions)
  - Multiple choice: 20% (varied combinations)
  - Matrix/Ranking: 10% (complex patterns)

Temporal distribution:
  - 70% submitted during business hours (9-18)
  - 20% submitted during evening (18-23)
  - 10% submitted during night/early morning
  - Realistic daily patterns (weekday vs weekend)
```

### Analytics (Pre-computed)
```
Metrics per questionnaire:
  - Response rate: 30-80%
  - Completion rate: 85-95%
  - Average completion time: 5-30 minutes
  - Demographics breakdown
  - Question-level statistics
  - Trend analysis (daily, weekly, monthly)
```

## 3. CHINESE DATA GENERATION

### Chinese Names (500 realistic names)
```typescript
// libs/mock-data/src/generators/chinese-names.ts

const SURNAMES = ['王', '李', '张', '刘', '陈', '杨', '黄', '赵', '周', '吴', ...]; // 100 surnames
const GIVEN_NAMES = ['明', '芳', '伟', '娜', '强', '丽', '军', '红', '敏', '涛', ...]; // 200 given names

// Generate: 王明, 李芳, 张伟, etc.
// Ensure proper UTF-8 encoding
```

### Chinese Text (Descriptions, Questions)
```typescript
// libs/mock-data/src/generators/chinese-text.ts

const SURVEY_TITLES = [
  '员工满意度调查',
  '产品用户体验反馈',
  '在线教学效果评估',
  '医疗服务质量评价',
  '客户服务满意度调查',
  ...
];

const QUESTION_TEMPLATES = [
  '您对{subject}的满意度如何？',
  '请评价{subject}的质量（1-5分）',
  '您认为{subject}需要改进的方面有哪些？',
  ...
];

const RESPONSE_SAMPLES = [
  '非常满意，服务态度很好',
  '基本满足需求，但还有改进空间',
  '需要进一步改进',
  '很好，推荐给朋友',
  ...
];
```

### Realistic Response Patterns
```typescript
// libs/mock-data/src/generators/realistic-responses.ts

// Satisfaction survey: 60% very satisfied, 25% satisfied, 10% neutral, 5% dissatisfied
// Product feedback: Varied text responses with realistic concerns
// Education survey: Realistic completion times (10-30 minutes)
// Health survey: Realistic demographic distributions
```

## 4. SEED EXECUTION FLOW

### Development Environment
```bash
# On application startup
npm run seed:dev

# Execution order:
1. Clear existing data (optional)
2. Seed users (user-service MySQL)
3. Seed questionnaires (questionnaire-service MySQL)
4. Seed responses (response-service MongoDB + MySQL metadata)
5. Seed analytics (analytics-service MongoDB)
6. Seed notification templates (notification-service MySQL)
7. Verify data integrity
8. Log summary statistics
```

### Testing Environment
```bash
# Before each test suite
npm run seed:test

# Execution:
1. Create isolated test database
2. Seed minimal data (10 users, 5 questionnaires, 100 responses)
3. Run tests
4. Cleanup (optional)
```

### Staging Environment
```bash
# Manual trigger
npm run seed:staging

# Execution:
1. Seed full dataset (500 users, 50 questionnaires, 100,000 responses)
2. Pre-compute analytics
3. Warm up caches
4. Verify performance
```

### Production Environment
```bash
# NEVER auto-seed
# Manual data only via admin panel
# Backup before any data operations
```

## 5. SEED SCRIPT EXAMPLES

### User Seed
```typescript
// libs/mock-data/src/seeds/seed-users.ts

export async function seedUsers(userService: UserService) {
  const users = [];
  
  // Generate 500 users
  for (let i = 0; i < 500; i++) {
    const user = UserFactory.create({
      username: `user_${i}`,
      email: `user${i}@example.com`,
      fullName: generateChineseName(),
      department: selectRandomDepartment(),
      role: selectRandomRole(),
      status: Math.random() > 0.05 ? 'active' : 'inactive'
    });
    users.push(user);
  }
  
  // Batch insert
  await userService.createMany(users);
  console.log(`✓ Seeded ${users.length} users`);
}
```

### Questionnaire Seed
```typescript
// libs/mock-data/src/seeds/seed-questionnaires.ts

export async function seedQuestionnaires(
  questionnaireService: QuestionnaireService
) {
  const templates = SURVEY_TEMPLATES; // 50 templates
  
  for (const template of templates) {
    const questionnaire = QuestionnaireFactory.create({
      title: template.title,
      description: template.description,
      questions: template.questions,
      creatorId: selectRandomResearcher(),
      status: 'published'
    });
    
    await questionnaireService.create(questionnaire);
  }
  
  console.log(`✓ Seeded ${templates.length} questionnaires`);
}
```

### Response Seed
```typescript
// libs/mock-data/src/seeds/seed-responses.ts

export async function seedResponses(
  responseService: ResponseService,
  questionnaires: Questionnaire[]
) {
  for (const questionnaire of questionnaires) {
    const responseCount = getRealisticResponseCount(questionnaire);
    
    for (let i = 0; i < responseCount; i++) {
      const response = ResponseFactory.create({
        questionnaireId: questionnaire.id,
        respondentId: selectRandomRespondent(),
        answers: generateRealisticAnswers(questionnaire.questions),
        submittedAt: generateRealisticTimestamp(),
        completionTimeSeconds: generateRealisticCompletionTime()
      });
      
      await responseService.submit(response);
    }
  }
  
  console.log(`✓ Seeded ${totalResponses} responses`);
}
```

### Analytics Seed
```typescript
// libs/mock-data/src/seeds/seed-analytics.ts

export async function seedAnalytics(
  analyticsService: AnalyticsService,
  questionnaires: Questionnaire[]
) {
  for (const questionnaire of questionnaires) {
    const stats = await analyticsService.computeStatistics(
      questionnaire.id
    );
    
    await analyticsService.cacheStatistics(questionnaire.id, stats);
  }
  
  console.log(`✓ Pre-computed analytics for ${questionnaires.length} questionnaires`);
}
```

## 6. CHARSET VALIDATION IN MOCK DATA

```typescript
// libs/mock-data/src/validators/charset-validator.ts

export function validateChineseText(text: string): boolean {
  // Ensure UTF-8 encoding
  const buffer = Buffer.from(text, 'utf8');
  const decoded = buffer.toString('utf8');
  
  // Check for mojibake
  if (text !== decoded) {
    throw new Error(`Charset error: ${text}`);
  }
  
  // Verify Chinese characters
  const chineseRegex = /[\u4E00-\u9FFF]/g;
  const matches = text.match(chineseRegex);
  
  return matches && matches.length > 0;
}

// Validate all mock data before insertion
for (const user of users) {
  validateChineseText(user.fullName);
  validateChineseText(user.department);
}
```

## 7. MOCK DATA STATISTICS

```
Total Records:
  - Users: 500
  - Questionnaires: 50
  - Responses: 100,000+
  - Questions: 1,000+
  - Analytics records: 50,000+

Storage Size:
  - MySQL: ~50 MB
  - MongoDB: ~200 MB
  - Redis: ~10 MB (cache only)

Generation Time:
  - Users: 2 seconds
  - Questionnaires: 5 seconds
  - Responses: 30-60 seconds
  - Analytics: 10-20 seconds
  - Total: ~2 minutes

Verification:
  - All Chinese text properly encoded
  - All timestamps realistic
  - All relationships valid
  - All constraints satisfied
```

## 8. CLEANUP & RESET

```bash
# Reset development data
npm run seed:reset

# Execution:
1. Drop all tables (MySQL)
2. Drop all collections (MongoDB)
3. Flush all keys (Redis)
4. Re-seed from scratch
5. Verify integrity

# Backup before reset
npm run seed:backup
```

