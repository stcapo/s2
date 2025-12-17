# Online Questionnaire System (OQS) - Architecture Design

## 1. MONOREPO STRUCTURE

```
oqs-monorepo/
├── apps/                                    # Microservices
│   ├── questionnaire-service/              # Questionnaire CRUD & templates
│   ├── response-service/                   # Response collection & storage
│   ├── user-service/                       # Auth, profiles, permissions
│   ├── analytics-service/                  # Statistics & insights
│   ├── export-service/                     # Multi-format export (Excel/PDF/JSON)
│   ├── notification-service/               # Email/SMS/in-app notifications
│   ├── file-service/                       # File upload/download management
│   └── api-gateway/                        # Request routing & rate limiting
│
├── libs/                                    # Shared libraries
│   ├── common/                             # Utilities, constants, helpers
│   ├── database/                           # DB connection pools, migrations
│   ├── auth/                               # JWT, RBAC, permission guards
│   ├── dto/                                # Shared data transfer objects
│   ├── entities/                           # Shared entity definitions
│   ├── messaging/                          # Event bus, message queue clients
│   ├── logger/                             # Structured logging (Chinese-safe)
│   └── mock-data/                          # Seed factories & generators
│
├── docker/                                  # Container configs
│   ├── docker-compose.yml                  # Local dev environment
│   ├── docker-compose.prod.yml             # Production setup
│   └── services/                           # Individual service Dockerfiles
│
├── scripts/                                 # Automation
│   ├── seed-mock-data.sh                   # Populate mock data
│   ├── migrate-databases.sh                # Run migrations
│   └── health-check.sh                     # Service health verification
│
├── docs/                                    # Documentation
│   ├── API_SPEC.md                         # OpenAPI specifications
│   ├── DATABASE_SCHEMA.md                  # DB design & charset strategy
│   ├── DEPLOYMENT.md                       # Production deployment guide
│   └── MOCK_DATA_STRATEGY.md               # Mock data generation approach
│
├── nx.json                                  # Nx workspace config
├── package.json                             # Monorepo dependencies
└── tsconfig.base.json                       # TypeScript base config
```

## 2. MICROSERVICE RESPONSIBILITIES

| Service | Responsibility | Primary DB | Cache Layer |
|---------|-----------------|-----------|-------------|
| **Questionnaire** | Create/update/delete questionnaires, templates, versioning | MySQL | Redis (template cache) |
| **Response** | Collect responses, validate, store, real-time counters | MongoDB (responses), MySQL (metadata) | Redis (response counters) |
| **User** | Authentication, profiles, permissions, roles | MySQL | Redis (session, JWT blacklist) |
| **Analytics** | Aggregations, statistics, insights, trends | MongoDB (computed results) | Redis (hot analytics) |
| **Export** | Generate Excel/PDF/JSON exports, async jobs | MongoDB (temp data) | Redis (job queue) |
| **Notification** | Send emails, SMS, in-app alerts | MySQL (templates) | Redis (notification queue) |
| **File** | Upload/download, virus scan, CDN integration | MySQL (metadata) | Redis (upload sessions) |
| **API Gateway** | Route requests, rate limit, auth check | None | Redis (rate limit counters) |

## 3. DATA OWNERSHIP & BOUNDARIES

**Questionnaire Service owns:**
- `questionnaires` table (MySQL)
- `questionnaire_versions` table (MySQL)
- `question_templates` collection (MongoDB)

**Response Service owns:**
- `responses` collection (MongoDB) - flexible schema for varied question types
- `response_metadata` table (MySQL) - indexing, timestamps
- `response_counters` (Redis) - real-time response counts

**User Service owns:**
- `users` table (MySQL)
- `roles` table (MySQL)
- `permissions` table (MySQL)
- `user_sessions` (Redis) - session tokens

**Analytics Service owns:**
- `analytics_cache` collection (MongoDB) - pre-computed stats
- `user_behavior` collection (MongoDB) - audit trail
- `hot_metrics` (Redis) - real-time dashboards

**Export Service owns:**
- `export_jobs` table (MySQL) - job tracking
- `export_temp_data` collection (MongoDB) - staging area

**Notification Service owns:**
- `notification_templates` table (MySQL)
- `notification_queue` (Redis) - async queue
- `notification_logs` collection (MongoDB)

**File Service owns:**
- `file_metadata` table (MySQL)
- `upload_sessions` (Redis)

## 4. DATABASE USAGE MAPPING

### MySQL (Structured, Relational)
- User accounts, roles, permissions
- Questionnaire definitions, metadata
- Response metadata (timestamps, user_id, questionnaire_id)
- File metadata, export job tracking
- Notification templates

**Charset Strategy**: All tables created with `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`

### MongoDB (Flexible, Document-based)
- Response documents (varied question types: text, choice, matrix, ranking)
- Question templates (reusable, versioned)
- Analytics aggregations (pre-computed)
- Audit logs, user behavior tracking
- Export staging data

**Charset Strategy**: UTF-8 native (MongoDB default), validate on insert

### Redis (Cache & Real-time)
- Session tokens (TTL: 24h)
- Response counters (real-time updates)
- Rate limit buckets (per IP/user)
- Notification queue (async processing)
- Hot analytics (TTL: 1h)
- Upload session state

## 5. INTER-SERVICE COMMUNICATION MODEL

### Synchronous (REST/gRPC)
- **API Gateway → Services**: REST for external clients
- **Service-to-Service**: gRPC for high-performance calls (e.g., Response → User for validation)

### Asynchronous (Event-driven)
- **Message Broker**: RabbitMQ (or Kafka for high-volume)
- **Events**:
  - `questionnaire.created` → Notification Service (send admin alert)
  - `response.submitted` → Analytics Service (update counters)
  - `response.submitted` → Export Service (if auto-export enabled)
  - `user.created` → Notification Service (send welcome email)
  - `export.requested` → Export Service (async job)

### Service Discovery
- Kubernetes DNS (prod) or Docker DNS (dev)
- Service names: `questionnaire-service:3001`, `response-service:3002`, etc.

## 6. MOCK DATA INJECTION STRATEGY

### Location: `libs/mock-data/`

**Structure:**
```
libs/mock-data/
├── factories/
│   ├── user.factory.ts          # Generate realistic Chinese users
│   ├── questionnaire.factory.ts # Generate survey templates
│   ├── response.factory.ts      # Generate varied response types
│   └── analytics.factory.ts     # Pre-computed statistics
├── seeds/
│   ├── seed-users.ts            # Populate user_service DB
│   ├── seed-questionnaires.ts   # Populate questionnaire_service DB
│   ├── seed-responses.ts        # Populate response_service DB
│   └── seed-analytics.ts        # Pre-compute analytics
└── generators/
    ├── chinese-names.ts         # Random Chinese names
    ├── chinese-text.ts          # Random Chinese text/descriptions
    └── realistic-data.ts        # Realistic survey responses
```

### Injection Points
1. **Development**: Run `npm run seed:dev` on startup
2. **Testing**: Seed before each test suite
3. **Staging**: Seed with 1000+ realistic records
4. **Production**: Never seed (manual data only)

### Mock Data Characteristics
- **Users**: 500 realistic Chinese names, varied roles
- **Questionnaires**: 50 templates (education, health, satisfaction surveys)
- **Responses**: 10,000+ varied responses per questionnaire
- **Analytics**: Pre-computed aggregations (response rates, demographics)

### Charset Handling in Mock Data
- All Chinese text stored as UTF-8
- Validation: Ensure no mojibake on retrieval
- Test: Verify Chinese characters render correctly in exports

