# OQS Architecture Design - Executive Summary

## DESIGN PRINCIPLES

### 1. Chinese-First System
- **Display Language**: All UI text in Simplified Chinese
- **Charset**: UTF-8mb4 everywhere (MySQL, MongoDB, Redis, application)
- **Validation**: Chinese character support verified at every layer
- **Localization**: Timestamps, numbers, currency in Chinese format

### 2. Microservice Architecture
- **8 Independent Services**: Each owns data, API, and business logic
- **Clear Boundaries**: No shared databases, no cross-service writes
- **Scalability**: Each service scales independently based on load
- **Resilience**: Service failure doesn't cascade to others

### 3. High-Concurrency Optimization
- **Response Service**: Handles 10,000+ concurrent submissions
- **Redis Caching**: Real-time counters, session management
- **Async Processing**: Non-blocking operations via message queue
- **Connection Pooling**: Optimized DB connections per service
- **Horizontal Scaling**: Kubernetes auto-scaling based on metrics

### 4. Data Ownership Model
- **No Shared Databases**: Each service has exclusive data ownership
- **API-First Communication**: Services call each other via REST/gRPC
- **Event-Driven Updates**: Async notifications for cross-service changes
- **Audit Trail**: All changes logged in MongoDB for compliance

## ARCHITECTURE OVERVIEW

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Applications                      │
│              (Web, Mobile, Desktop, API Clients)             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────┐
        │      API Gateway (3000)        │
        │  - Rate Limiting               │
        │  - Authentication              │
        │  - Request Routing             │
        │  - Response Aggregation        │
        └────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
   ┌─────────┐    ┌─────────┐    ┌─────────┐
   │Question │    │Response │    │  User   │
   │Service  │    │Service  │    │Service  │
   │(3001)   │    │(3002)   │    │(3003)   │
   └─────────┘    └─────────┘    └─────────┘
        │                │                │
        ▼                ▼                ▼
   ┌─────────┐    ┌─────────┐    ┌─────────┐
   │Analytics│    │ Export  │    │Notif.   │
   │Service  │    │Service  │    │Service  │
   │(3004)   │    │(3005)   │    │(3007)   │
   └─────────┘    └─────────┘    └─────────┘
        │                │                │
        └────────────────┼────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
    ┌────────┐      ┌────────┐      ┌────────┐
    │ MySQL  │      │MongoDB │      │ Redis  │
    │(MySQL) │      │(Docs)  │      │(Cache) │
    └────────┘      └────────┘      └────────┘
        │                │                │
        └────────────────┼────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
    ┌────────┐      ┌────────┐      ┌────────┐
    │RabbitMQ│      │Jaeger  │      │Prometheus
    │(Events)│      │(Tracing)       │(Metrics)
    └────────┘      └────────┘      └────────┘
```

## SERVICE RESPONSIBILITIES

| Service | Owns | Reads | Publishes |
|---------|------|-------|-----------|
| **Questionnaire** | Questionnaires, Templates | Users (gRPC) | questionnaire.* events |
| **Response** | Responses, Metadata | Questionnaires (gRPC), Users (gRPC) | response.submitted |
| **User** | Users, Roles, Permissions | None | user.created, user.updated |
| **Analytics** | Analytics Cache | Responses (MongoDB), Users | analytics.computed |
| **Export** | Export Jobs | Responses, Questionnaires | export.completed |
| **Notification** | Templates, Logs | Users | notification.sent |
| **File** | File Metadata | Users | file.uploaded |
| **API Gateway** | None | All services | None |

## DATABASE MAPPING

### MySQL (Relational, Structured)
```
User Service:
  - users (500 records)
  - roles (5 records)
  - permissions (50 records)
  - user_roles (500 records)

Questionnaire Service:
  - questionnaires (50 records)
  - questionnaire_versions (100 records)

Response Service:
  - response_metadata (100,000 records)

Export Service:
  - export_jobs (tracking)

Notification Service:
  - notification_templates (20 records)

File Service:
  - file_metadata (tracking)

Total: ~100,000 records, ~50 MB
Charset: utf8mb4_unicode_ci
```

### MongoDB (Document, Flexible)
```
Response Service:
  - responses (100,000+ documents)
  - Flexible schema for varied question types

Analytics Service:
  - analytics_cache (pre-computed stats)
  - user_behavior (audit trail)

Notification Service:
  - notification_logs (audit)

Total: ~200 MB
Charset: UTF-8 native
```

### Redis (Cache, Real-time)
```
Session Management:
  - session:{user_id}:{token} (TTL: 24h)

Response Counters:
  - response:count:{questionnaire_id} (real-time)

Rate Limiting:
  - rate_limit:{identifier}:{endpoint} (TTL: 1m)

Notification Queue:
  - notification:queue (FIFO)

Hot Analytics:
  - analytics:hot:{questionnaire_id} (TTL: 1h)

Total: ~10 MB (cache only)
```

## COMMUNICATION PATTERNS

### Synchronous (REST/gRPC)
- **REST**: Client ↔ API Gateway ↔ Services
- **gRPC**: Service-to-Service high-performance calls
- **SLA**: < 500ms for REST, < 100ms for gRPC

### Asynchronous (Event-Driven)
- **Message Broker**: RabbitMQ
- **Events**: response.submitted, questionnaire.created, user.created
- **Subscribers**: Analytics, Notification, Export, Audit services
- **Guarantee**: At-least-once delivery

### Service Discovery
- **Development**: Docker DNS (service_name:port)
- **Production**: Kubernetes DNS (service_name.namespace.svc.cluster.local)

## MOCK DATA STRATEGY

### Volumes
- **Users**: 500 (50 admins, 100 researchers, 350 respondents)
- **Questionnaires**: 50 (education, health, satisfaction, research, HR)
- **Responses**: 100,000+ (100-10,000 per questionnaire)
- **Analytics**: Pre-computed for all questionnaires

### Injection Points
1. **Development**: Auto-seed on startup (`npm run seed:dev`)
2. **Testing**: Seed before each test suite
3. **Staging**: Manual seed with full dataset
4. **Production**: Never seed (manual data only)

### Chinese Data
- **Names**: 500 realistic Chinese names
- **Text**: Chinese descriptions, questions, responses
- **Charset**: UTF-8 validation on all inserts
- **Verification**: No mojibake on retrieval

## SCALING STRATEGY

### Horizontal Scaling
- **API Gateway**: 3-10 replicas (stateless)
- **Response Service**: 5-20 replicas (high load)
- **Questionnaire Service**: 2-5 replicas
- **Analytics Service**: 2-5 replicas (batch)

### Vertical Scaling
- **MySQL**: Increase memory, CPU, disk
- **MongoDB**: Sharding by questionnaire_id
- **Redis**: Cluster mode for HA

### Load Balancing
- **Kubernetes Service**: Internal DNS
- **Nginx Ingress**: External traffic
- **Round-robin**: With health checks

## PERFORMANCE TARGETS

| Metric | Target | Strategy |
|--------|--------|----------|
| Response Time (p95) | < 500ms | Caching, async processing |
| Throughput | 10,000 req/s | Horizontal scaling |
| Availability | 99.9% | Multi-replica, health checks |
| Data Consistency | Eventual | Event-driven updates |
| Recovery Time | < 5 min | Auto-restart, failover |

## SECURITY CONSIDERATIONS

- **Authentication**: JWT tokens (24h TTL)
- **Authorization**: RBAC with role-based permissions
- **Rate Limiting**: Per IP, per user, per endpoint
- **Encryption**: TLS for all inter-service communication
- **Audit Logging**: All changes logged in MongoDB
- **Data Privacy**: User data encrypted at rest

## DEPLOYMENT ENVIRONMENTS

### Development
- Docker Compose (all services + databases)
- Auto-seed mock data
- Hot reload enabled
- Debug logging

### Staging
- Kubernetes cluster
- Full dataset (500 users, 50 questionnaires, 100,000 responses)
- Performance testing
- Load testing

### Production
- Kubernetes cluster (multi-zone)
- Auto-scaling enabled
- Monitoring & alerting
- Backup & disaster recovery

## NEXT STEPS

1. **Initialize Monorepo**: Set up Nx workspace
2. **Create Shared Libraries**: Common, database, auth, messaging
3. **Implement Services**: Start with User Service, then Questionnaire, Response
4. **Setup Infrastructure**: Docker Compose, Kubernetes manifests
5. **Implement Mock Data**: Factories, seeds, generators
6. **Integration Testing**: Service-to-service communication
7. **Performance Testing**: Load testing, stress testing
8. **Documentation**: API specs, deployment guides

## DESIGN DECISIONS EXPLAINED

### Why Microservices?
- **Scalability**: Each service scales independently
- **Resilience**: Service failure doesn't affect others
- **Flexibility**: Different tech stacks per service if needed
- **Team Autonomy**: Teams own their services end-to-end

### Why MySQL + MongoDB + Redis?
- **MySQL**: Structured data, ACID transactions, relational integrity
- **MongoDB**: Flexible schema for varied response types, audit logs
- **Redis**: Real-time counters, caching, session management

### Why Event-Driven?
- **Decoupling**: Services don't need to know about each other
- **Scalability**: Async processing doesn't block requests
- **Auditability**: All events logged for compliance
- **Extensibility**: Easy to add new subscribers

### Why gRPC for Service-to-Service?
- **Performance**: Binary protocol, faster than REST
- **Efficiency**: HTTP/2 multiplexing
- **Type Safety**: Protocol buffers ensure compatibility
- **Streaming**: Support for bidirectional streaming

### Why Kubernetes?
- **Orchestration**: Automatic deployment, scaling, recovery
- **Service Discovery**: Built-in DNS
- **Load Balancing**: Automatic traffic distribution
- **Monitoring**: Integrated metrics and logging

