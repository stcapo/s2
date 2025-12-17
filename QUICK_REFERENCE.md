# Quick Reference Guide

## 🎯 At a Glance

### System Overview
- **Type**: Research-grade Online Questionnaire System
- **Language**: Simplified Chinese (primary display)
- **Architecture**: Microservices (8 services)
- **Storage**: MySQL + MongoDB + Redis
- **Deployment**: Docker + Kubernetes
- **Performance**: 10,000+ concurrent users

### 8 Microservices
| # | Service | Port | Primary DB | Purpose |
|---|---------|------|-----------|---------|
| 1 | API Gateway | 3000 | None | Routing, rate limiting, auth |
| 2 | Questionnaire | 3001 | MySQL | Survey CRUD, templates |
| 3 | Response | 3002 | MongoDB | Response collection, storage |
| 4 | User | 3003 | MySQL | Auth, profiles, permissions |
| 5 | Analytics | 3004 | MongoDB | Statistics, insights |
| 6 | Export | 3005 | MongoDB | Excel/PDF/JSON export |
| 7 | File | 3006 | MySQL | File upload/download |
| 8 | Notification | 3007 | MySQL | Email, SMS, in-app |

### Database Mapping
```
MySQL (Relational)
├── users (500)
├── questionnaires (50)
├── response_metadata (100,000)
├── roles, permissions
└── file_metadata, export_jobs

MongoDB (Document)
├── responses (100,000+)
├── analytics_cache
├── audit_logs
└── export_temp_data

Redis (Cache)
├── session:{user_id}:{token}
├── response:count:{questionnaire_id}
├── rate_limit:{identifier}:{endpoint}
├── notification:queue
└── analytics:hot:{questionnaire_id}
```

### Communication Patterns
```
REST (Client ↔ Gateway ↔ Services)
  └─ SLA: < 500ms

gRPC (Service ↔ Service)
  └─ SLA: < 100ms

RabbitMQ (Event-Driven)
  ├─ response.submitted
  ├─ questionnaire.created
  ├─ user.created
  └─ export.requested
```

### Mock Data Volumes
```
Users:           500 (50 admins, 100 researchers, 350 respondents)
Questionnaires:  50 (education, health, satisfaction, research, HR)
Responses:       100,000+ (100-10,000 per questionnaire)
Analytics:       Pre-computed for all questionnaires
```

### Charset Strategy
```
MySQL:    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci
MongoDB:  UTF-8 native (validate on insert)
Redis:    UTF-8 strings
App:      SET NAMES utf8mb4 on connection
```

## 📁 Directory Structure

```
oqs-monorepo/
├── apps/                    # 8 microservices
├── libs/                    # 8 shared libraries
├── docker/                  # Docker + Kubernetes configs
├── scripts/                 # Automation scripts
├── docs/                    # Documentation
├── docker-compose.yml       # Dev environment
├── nx.json                  # Nx workspace config
└── package.json             # Dependencies
```

## 🔄 Data Flow Example: Response Submission

```
1. Client POST /api/v1/responses
   ↓
2. API Gateway
   - Rate limit check
   - Auth verification
   - Route to Response Service
   ↓
3. Response Service
   - Validate response
   - Store metadata (MySQL)
   - Store response (MongoDB)
   - Increment counter (Redis)
   - Publish event (RabbitMQ)
   ↓
4. Event Subscribers
   - Analytics Service (update counters)
   - Notification Service (send confirmation)
   - Export Service (queue export job)
   ↓
5. Response
   - 200 OK with response_id
```

## 🚀 Scaling Strategy

### Horizontal Scaling
```
API Gateway:        3-10 replicas (stateless)
Response Service:   5-20 replicas (high load)
Questionnaire:      2-5 replicas
Analytics:          2-5 replicas (batch)
```

### Vertical Scaling
```
MySQL:    Increase memory, CPU, disk
MongoDB:  Sharding by questionnaire_id
Redis:    Cluster mode for HA
```

## 🔒 Security

```
Authentication:  JWT tokens (24h TTL)
Authorization:   RBAC with role-based permissions
Rate Limiting:   Per IP, per user, per endpoint
Encryption:      TLS for inter-service communication
Audit Logging:   All changes logged in MongoDB
Data Privacy:    User data encrypted at rest
```

## 📊 Performance Targets

```
Response Time (p95):  < 500ms
Throughput:           10,000 req/s
Availability:         99.9%
Data Consistency:     Eventual
Recovery Time:        < 5 min
```

## 🛠️ Technology Stack

```
Backend:        NestJS (TypeScript)
APIs:           REST + gRPC
Databases:      MySQL 8.0, MongoDB 5.0, Redis 7.0
Message Queue:  RabbitMQ 3.11
Monorepo:       Nx workspace
Containers:     Docker
Orchestration:  Kubernetes
Observability:  Jaeger, Prometheus, ELK Stack
```

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Project overview & index |
| ARCHITECTURE.md | Complete monorepo structure |
| DESIGN_SUMMARY.md | Executive summary |
| DATABASE_SCHEMA.md | Database design & charset |
| COMMUNICATION_STRATEGY.md | Inter-service communication |
| MOCK_DATA_STRATEGY.md | Mock data generation |
| DIRECTORY_STRUCTURE.md | Complete file structure |
| QUICK_REFERENCE.md | This file |

## 🎯 Key Design Decisions

### Why Microservices?
- Independent scaling per service
- Service failure isolation
- Team autonomy
- Technology flexibility

### Why MySQL + MongoDB + Redis?
- **MySQL**: Structured data, ACID, relational integrity
- **MongoDB**: Flexible schema, audit logs, analytics
- **Redis**: Real-time counters, caching, sessions

### Why Event-Driven?
- Service decoupling
- Async processing
- Auditability
- Extensibility

### Why gRPC for Service-to-Service?
- Binary protocol (faster than REST)
- HTTP/2 multiplexing
- Type safety (protocol buffers)
- Bidirectional streaming

### Why Kubernetes?
- Automatic orchestration
- Service discovery
- Load balancing
- Integrated monitoring

## 🔍 Service Responsibilities

### Questionnaire Service
- Create/update/delete questionnaires
- Manage templates
- Version control
- Publish events

### Response Service
- Collect responses
- Validate answers
- Store in MongoDB
- Track metadata in MySQL
- Update real-time counters in Redis
- Publish events

### User Service
- User authentication
- Profile management
- Role-based access control
- Permission management
- Session management

### Analytics Service
- Compute statistics
- Generate insights
- Cache results
- Publish analytics events

### Export Service
- Generate exports (Excel, PDF, JSON, CSV)
- Manage export jobs
- Queue async processing
- Store temporary data

### Notification Service
- Send emails
- Send SMS
- In-app notifications
- Manage templates
- Queue notifications

### File Service
- Handle file uploads
- Manage downloads
- Virus scanning
- CDN integration
- Track file metadata

### API Gateway
- Route requests
- Rate limiting
- Authentication
- Response aggregation
- Error handling

## 📈 Mock Data Injection

### Development
```bash
npm run seed:dev
# Auto-seed on startup
# 500 users, 50 questionnaires, 100,000+ responses
```

### Testing
```bash
npm run seed:test
# Seed before each test suite
# Minimal dataset (10 users, 5 questionnaires, 100 responses)
```

### Staging
```bash
npm run seed:staging
# Manual trigger
# Full dataset with pre-computed analytics
```

### Production
```
NEVER auto-seed
Manual data only via admin panel
```

## 🔗 Inter-Service Communication

### Synchronous (REST)
```
Client → API Gateway → Service
Response: < 500ms
```

### Synchronous (gRPC)
```
Service → Service (high-performance)
Response: < 100ms
```

### Asynchronous (RabbitMQ)
```
Service → RabbitMQ → Multiple Subscribers
Guarantee: At-least-once delivery
```

## 🌐 Service Discovery

### Development (Docker)
```
questionnaire-service:3001
response-service:3002
user-service:3003
```

### Production (Kubernetes)
```
questionnaire-service.oqs.svc.cluster.local:3001
response-service.oqs.svc.cluster.local:3002
user-service.oqs.svc.cluster.local:3003
```

## 📋 Charset Handling

### MySQL Connection
```sql
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;
```

### TypeORM Config
```typescript
{
  charset: 'utf8mb4',
  collation: 'utf8mb4_unicode_ci',
  supportBigNumbers: true,
  bigNumberStrings: true
}
```

### MongoDB Validation
```javascript
// UTF-8 is default
// Validate on insert at application level
```

### Application Level
```typescript
// Validate Chinese text
const chineseRegex = /[\u4E00-\u9FFF]/g;
// Ensure no mojibake
```

## 🎓 Academic Considerations

- **Thesis-Ready**: Defensible architecture
- **Performance Testing**: Supports load testing
- **Scalability**: Demonstrates high-concurrency handling
- **Data Integrity**: ACID + eventual consistency
- **Audit Trail**: Complete change logging
- **Reproducibility**: Mock data for testing

---

**Quick Links**:
- [Full Architecture](./ARCHITECTURE.md)
- [Design Summary](./DESIGN_SUMMARY.md)
- [Database Schema](./DATABASE_SCHEMA.md)
- [Communication Strategy](./COMMUNICATION_STRATEGY.md)
- [Mock Data Strategy](./MOCK_DATA_STRATEGY.md)
- [Directory Structure](./DIRECTORY_STRUCTURE.md)

