# Online Questionnaire System (OQS) - Architecture Design

## 📋 Overview

This is a **research-grade Online Questionnaire System** designed with:
- **Microservice Architecture**: 8 independent NestJS services
- **Hybrid Storage**: MySQL (relational) + MongoDB (flexible) + Redis (cache)
- **Chinese-First Design**: UTF-8mb4 charset throughout
- **High-Concurrency**: Optimized for 10,000+ concurrent users
- **Event-Driven**: Asynchronous processing via RabbitMQ
- **Production-Ready**: Kubernetes-native deployment

## 📚 Documentation Index

### Architecture & Design
1. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete monorepo structure
   - Folder organization (apps, libs, docker, scripts)
   - 8 microservices with responsibilities
   - Data ownership boundaries
   - Database mapping (MySQL/MongoDB/Redis)
   - Inter-service communication model
   - Mock data injection strategy

2. **[DESIGN_SUMMARY.md](./DESIGN_SUMMARY.md)** - Executive summary
   - Design principles (Chinese-first, microservices, high-concurrency)
   - Architecture overview with diagrams
   - Service responsibilities table
   - Database mapping details
   - Communication patterns
   - Mock data strategy
   - Scaling strategy
   - Performance targets
   - Security considerations
   - Design decisions explained

### Database & Data
3. **[DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)** - Complete database design
   - Charset strategy (UTF-8mb4 everywhere)
   - MySQL schema (8 tables with full DDL)
   - MongoDB schema (3 collections with validation)
   - Redis schema (key-value patterns)
   - Migration strategy
   - Charset verification queries

4. **[MOCK_DATA_STRATEGY.md](./MOCK_DATA_STRATEGY.md)** - Mock data generation
   - Library structure (factories, generators, seeds)
   - Mock data volumes (500 users, 50 questionnaires, 100,000+ responses)
   - Chinese data generation (names, text, responses)
   - Seed execution flow (dev, test, staging, production)
   - Seed script examples
   - Charset validation
   - Cleanup & reset procedures

### Deployment & Communication
5. **[COMMUNICATION_STRATEGY.md](./COMMUNICATION_STRATEGY.md)** - Inter-service communication
   - 4 communication patterns (REST, gRPC, Event-driven, Service Discovery)
   - API Gateway responsibilities
   - Rate limiting strategy
   - Error handling & circuit breaker
   - Logging & tracing
   - Deployment architecture (Docker Compose + Kubernetes)
   - Health checks & monitoring
   - Scaling strategy

6. **[DIRECTORY_STRUCTURE.md](./DIRECTORY_STRUCTURE.md)** - Complete file structure
   - Root level organization
   - Apps directory (8 services with full structure)
   - Libs directory (8 shared libraries)
   - Docker directory (compose, k8s manifests)
   - Scripts directory (automation)
   - Docs directory (documentation)

## 🏗️ System Architecture

### Microservices (8 Total)
```
1. API Gateway (3000)           - Request routing, rate limiting, auth
2. Questionnaire Service (3001) - Survey CRUD, templates, versioning
3. Response Service (3002)      - Response collection, validation, storage
4. User Service (3003)          - Authentication, profiles, permissions
5. Analytics Service (3004)     - Statistics, insights, trends
6. Export Service (3005)        - Excel/PDF/JSON export, async jobs
7. File Service (3006)          - File upload/download, CDN integration
8. Notification Service (3007)  - Email, SMS, in-app notifications
```

### Data Storage
```
MySQL (Relational)
  - Users, Roles, Permissions
  - Questionnaires, Metadata
  - Response Metadata
  - File Metadata, Export Jobs
  - Notification Templates
  Charset: utf8mb4_unicode_ci

MongoDB (Document)
  - Response Documents (flexible schema)
  - Question Templates
  - Analytics Cache
  - Audit Logs
  - Export Staging Data
  Charset: UTF-8 native

Redis (Cache & Real-time)
  - Session Tokens (TTL: 24h)
  - Response Counters (real-time)
  - Rate Limit Buckets (TTL: 1m)
  - Notification Queue (FIFO)
  - Hot Analytics (TTL: 1h)
```

### Communication
```
Synchronous:
  - REST: Client ↔ API Gateway ↔ Services
  - gRPC: Service-to-Service (high-performance)

Asynchronous:
  - RabbitMQ: Event-driven messaging
  - Events: response.submitted, questionnaire.created, user.created

Service Discovery:
  - Docker DNS (dev): service_name:port
  - Kubernetes DNS (prod): service_name.namespace.svc.cluster.local
```

## 📊 Mock Data

### Volumes
- **Users**: 500 (50 admins, 100 researchers, 350 respondents)
- **Questionnaires**: 50 (education, health, satisfaction, research, HR)
- **Responses**: 100,000+ (100-10,000 per questionnaire)
- **Analytics**: Pre-computed for all questionnaires

### Chinese Data
- **Names**: 500 realistic Chinese names
- **Text**: Chinese descriptions, questions, responses
- **Charset**: UTF-8 validation on all inserts
- **Verification**: No mojibake on retrieval

### Injection Points
1. **Development**: Auto-seed on startup (`npm run seed:dev`)
2. **Testing**: Seed before each test suite
3. **Staging**: Manual seed with full dataset
4. **Production**: Never seed (manual data only)

## 🚀 Performance Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| Response Time (p95) | < 500ms | Caching, async processing |
| Throughput | 10,000 req/s | Horizontal scaling |
| Availability | 99.9% | Multi-replica, health checks |
| Data Consistency | Eventual | Event-driven updates |
| Recovery Time | < 5 min | Auto-restart, failover |

## 🔒 Security

- **Authentication**: JWT tokens (24h TTL)
- **Authorization**: RBAC with role-based permissions
- **Rate Limiting**: Per IP, per user, per endpoint
- **Encryption**: TLS for all inter-service communication
- **Audit Logging**: All changes logged in MongoDB
- **Data Privacy**: User data encrypted at rest

## 📦 Technology Stack

### Backend
- **Framework**: NestJS (TypeScript)
- **API**: REST + gRPC
- **Databases**: MySQL 8.0, MongoDB 5.0, Redis 7.0
- **Message Queue**: RabbitMQ 3.11
- **Monorepo**: Nx workspace

### Observability
- **Tracing**: Jaeger
- **Metrics**: Prometheus
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)

### Deployment
- **Containers**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions

## 🎯 Design Principles

### 1. Chinese-First System
- All UI text in Simplified Chinese
- UTF-8mb4 charset everywhere
- Chinese character support verified at every layer
- Timestamps, numbers, currency in Chinese format

### 2. Microservice Architecture
- 8 independent services with clear boundaries
- No shared databases, no cross-service writes
- Each service scales independently
- Service failure doesn't cascade

### 3. High-Concurrency Optimization
- Response Service handles 10,000+ concurrent submissions
- Redis caching for real-time counters
- Async processing via message queue
- Connection pooling optimized per service
- Kubernetes auto-scaling based on metrics

### 4. Data Ownership Model
- Each service owns exclusive data
- API-first communication between services
- Event-driven updates for cross-service changes
- Audit trail for all changes

## 📖 How to Use This Documentation

1. **Start with [DESIGN_SUMMARY.md](./DESIGN_SUMMARY.md)** for executive overview
2. **Read [ARCHITECTURE.md](./ARCHITECTURE.md)** for complete structure
3. **Review [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)** for data design
4. **Study [COMMUNICATION_STRATEGY.md](./COMMUNICATION_STRATEGY.md)** for inter-service patterns
5. **Check [MOCK_DATA_STRATEGY.md](./MOCK_DATA_STRATEGY.md)** for data generation
6. **Reference [DIRECTORY_STRUCTURE.md](./DIRECTORY_STRUCTURE.md)** for file organization

## 🔄 Next Steps

1. Initialize Nx monorepo workspace
2. Create shared libraries (common, database, auth, messaging)
3. Implement User Service (foundation for auth)
4. Implement Questionnaire Service
5. Implement Response Service
6. Setup Docker Compose for local development
7. Implement remaining services
8. Setup Kubernetes manifests
9. Implement mock data generation
10. Performance & load testing

## 📝 Notes

- **No business logic code yet** - This is architecture design only
- **No frontend implementation** - Backend API design only
- **Academic-grade quality** - Suitable for thesis and performance testing
- **Production-ready** - Designed for real-world deployment
- **Scalable** - Supports high concurrency and growth

## 📞 Questions?

Refer to the specific documentation files for detailed information on:
- Architecture decisions: [DESIGN_SUMMARY.md](./DESIGN_SUMMARY.md)
- Database design: [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)
- Service communication: [COMMUNICATION_STRATEGY.md](./COMMUNICATION_STRATEGY.md)
- Mock data: [MOCK_DATA_STRATEGY.md](./MOCK_DATA_STRATEGY.md)
- File structure: [DIRECTORY_STRUCTURE.md](./DIRECTORY_STRUCTURE.md)

---

**Status**: Architecture Design Complete ✓
**Last Updated**: 2024-12-16
**Version**: 1.0

