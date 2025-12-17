# OQS Quick Start Guide

## Prerequisites

- Node.js 18+
- npm 9+
- Docker & Docker Compose
- Git

## Installation

### 1. Clone and Setup
```bash
cd /usr/local/src/projects/s2

# Copy environment file
cp .env.example .env

# Install dependencies
npm install
```

### 2. Start Development Environment
```bash
# Start all services (MySQL, MongoDB, Redis, RabbitMQ, Services)
docker-compose up -d

# Wait for services to be healthy (30-60 seconds)
docker-compose ps

# View logs
docker-compose logs -f
```

### 3. Verify Services (Through API Gateway on Port 8000)

#### Create a User
```bash
curl -X POST http://localhost:8000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "fullName": "测试用户"
  }'
```

#### Create Questionnaire
```bash
curl -X POST http://localhost:8000/api/v1/questionnaires \
  -H "Content-Type: application/json" \
  -d '{
    "title": "满意度调查",
    "description": "请评价我们的服务",
    "creatorId": 1,
    "questions": []
  }'
```

#### Submit Response
```bash
curl -X POST http://localhost:8000/api/v1/responses \
  -H "Content-Type: application/json" \
  -d '{
    "questionnaireId": 1,
    "respondentId": 1,
    "answers": [
      {
        "questionId": "q1",
        "questionText": "您的满意度如何?",
        "answerType": "choice",
        "answerValue": "非常满意"
      }
    ],
    "completionTimeSeconds": 120
  }'
```

#### Get Analytics
```bash
curl http://localhost:8000/api/v1/analytics/1
```

#### Create Export
```bash
curl -X POST http://localhost:8000/api/v1/exports \
  -H "Content-Type: application/json" \
  -d '{
    "questionnaireId": 1,
    "requesterId": 1,
    "format": "excel"
  }'
```

## Database Access

### MySQL
```bash
# Connect to MySQL
docker exec -it oqs-mysql mysql -u oqs_user -p oqs_db
# Password: oqs_password_dev

# Verify charset
SELECT TABLE_NAME, TABLE_COLLATION FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_SCHEMA = 'oqs_db';
```

### MongoDB
```bash
# Connect to MongoDB
docker exec -it oqs-mongodb mongosh -u oqs_user -p oqs_password_dev --authenticationDatabase admin

# List databases
show dbs

# Use oqs_db
use oqs_db

# List collections
show collections

# Query responses
db.responses.find().limit(5)
```

### Redis
```bash
# Connect to Redis
docker exec -it oqs-redis redis-cli

# Check keys
KEYS *

# Get session
GET session:1:token
```

### RabbitMQ
```bash
# Access Management UI
# URL: http://localhost:15672
# Username: guest
# Password: guest
```

## Development Commands

### Build Services
```bash
npm run build
```

### Run Tests
```bash
npm run test
```

### Lint Code
```bash
npm run lint
```

### Format Code
```bash
npm run format
```

### View Service Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f user-service
docker-compose logs -f questionnaire-service
docker-compose logs -f response-service
```

### Stop Services
```bash
docker-compose down

# Remove volumes (WARNING: deletes data)
docker-compose down -v
```

## Architecture Overview

```
┌─────────────────────────────────────────┐
│         Client Applications             │
└────────────────┬────────────────────────┘
                 │
        ┌────────▼────────┐
        │  API Gateway    │
        │   (Port 3000)   │
        └────────┬────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
    ▼            ▼            ▼
┌────────┐  ┌──────────┐  ┌────────┐
│ User   │  │Question- │  │Response│
│Service │  │naire Svc │  │Service │
│(3003)  │  │ (3001)   │  │(3002)  │
└────────┘  └──────────┘  └────────┘
    │            │            │
    ▼            ▼            ▼
┌────────┐  ┌──────────┐  ┌────────┐
│ MySQL  │  │ MySQL    │  │MongoDB │
│        │  │          │  │        │
└────────┘  └──────────┘  └────────┘
```

## Charset Verification

### MySQL
```sql
-- Verify all tables use utf8mb4
SELECT TABLE_NAME, TABLE_COLLATION 
FROM INFORMATION_SCHEMA.TABLES 
WHERE TABLE_SCHEMA = 'oqs_db'
AND TABLE_COLLATION NOT LIKE 'utf8mb4%';
-- Should return empty result
```

### Test Chinese Characters
```bash
# Create user with Chinese name
curl -X POST http://localhost:3003/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user_cn",
    "email": "cn@example.com",
    "password": "password123",
    "fullName": "张三"
  }'

# Verify Chinese characters are stored correctly
curl http://localhost:3003/api/v1/users/2
```

## Troubleshooting

### Services Won't Start
```bash
# Check Docker logs
docker-compose logs

# Rebuild images
docker-compose build --no-cache

# Restart services
docker-compose restart
```

### Database Connection Failed
```bash
# Check MySQL is running
docker-compose logs mysql

# Check MongoDB is running
docker-compose logs mongodb

# Verify environment variables
cat .env
```

### Port Already in Use
```bash
# Find process using port
lsof -i :3001

# Kill process
kill -9 <PID>

# Or change port in .env
```

## Performance Testing

### Load Test User Service
```bash
# Create 100 users
for i in {1..100}; do
  curl -X POST http://localhost:8000/api/v1/users \
    -H "Content-Type: application/json" \
    -d "{
      \"username\": \"user_$i\",
      \"email\": \"user$i@example.com\",
      \"password\": \"password123\",
      \"fullName\": \"用户$i\"
    }"
done
```

### Load Test Response Service
```bash
# Submit 1000 responses
for i in {1..1000}; do
  curl -X POST http://localhost:8000/api/v1/responses \
    -H "Content-Type: application/json" \
    -d "{
      \"questionnaireId\": 1,
      \"respondentId\": $((i % 100 + 1)),
      \"answers\": [{
        \"questionId\": \"q1\",
        \"questionText\": \"满意度\",
        \"answerType\": \"choice\",
        \"answerValue\": \"满意\"
      }],
      \"completionTimeSeconds\": $((RANDOM % 300 + 60))
    }"
done
```

## Next Steps

1. Implement remaining services (Analytics, Export, Notification, File, API Gateway)
2. Setup mock data generation
3. Implement integration tests
4. Setup Kubernetes manifests for production
5. Configure CI/CD pipeline

---

**Documentation**: See [README.md](./README.md) for complete documentation
**Architecture**: See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed design
**Progress**: See [IMPLEMENTATION_PROGRESS.md](./IMPLEMENTATION_PROGRESS.md) for implementation status

