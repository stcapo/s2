# Inter-Service Communication & Deployment Strategy

## 1. COMMUNICATION PATTERNS

### Pattern 1: Synchronous REST (External Clients)
```
Client → API Gateway (port 3000)
         ↓
    [Rate Limit Check]
    [Auth Verification]
         ↓
    Route to Service
         ↓
    Questionnaire Service (3001)
    Response Service (3002)
    User Service (3003)
    etc.
```

**Use Cases:**
- Client requests (web/mobile)
- Real-time data fetching
- Immediate response required

**Response Time SLA**: < 500ms

### Pattern 2: Synchronous gRPC (Service-to-Service)
```
Response Service → User Service (gRPC)
  [Validate respondent]
  [Check permissions]
  [Get user profile]
```

**Use Cases:**
- High-frequency inter-service calls
- Performance-critical operations
- Bulk data transfers

**Response Time SLA**: < 100ms

**gRPC Services:**
- `user-service:50051` - User validation, permission checks
- `questionnaire-service:50052` - Questionnaire lookup
- `file-service:50053` - File operations

### Pattern 3: Asynchronous Event-Driven (Message Queue)
```
Response Service publishes:
  event: "response.submitted"
  payload: { questionnaire_id, respondent_id, response_id }
         ↓
    RabbitMQ Exchange
         ↓
    ├→ Analytics Service (update counters)
    ├→ Notification Service (send confirmation)
    └→ Export Service (if auto-export enabled)
```

**Use Cases:**
- Non-blocking operations
- Multiple subscribers
- Eventual consistency acceptable
- Audit logging

**Message Broker**: RabbitMQ (or Kafka for high-volume)

**Exchanges:**
- `oqs.events.questionnaire` - Questionnaire lifecycle
- `oqs.events.response` - Response submissions
- `oqs.events.user` - User actions
- `oqs.events.export` - Export jobs
- `oqs.events.notification` - Notification triggers

**Queues:**
- `analytics.response_submitted`
- `notification.response_submitted`
- `export.response_submitted`
- `audit.all_events`

### Pattern 4: Service Discovery
```
Development (Docker Compose):
  questionnaire-service:3001
  response-service:3002
  user-service:3003
  (DNS: service_name:port)

Production (Kubernetes):
  questionnaire-service.oqs.svc.cluster.local:3001
  response-service.oqs.svc.cluster.local:3002
  user-service.oqs.svc.cluster.local:3003
  (DNS: service_name.namespace.svc.cluster.local:port)
```

## 2. API GATEWAY RESPONSIBILITIES

```typescript
// API Gateway (port 3000)
// Responsibilities:
// 1. Request routing
// 2. Authentication/Authorization
// 3. Rate limiting
// 4. Request/Response logging
// 5. Error handling
// 6. API versioning

Routes:
  POST   /api/v1/questionnaires          → questionnaire-service:3001
  GET    /api/v1/questionnaires/:id      → questionnaire-service:3001
  POST   /api/v1/responses               → response-service:3002
  GET    /api/v1/responses/:id           → response-service:3002
  POST   /api/v1/auth/login              → user-service:3003
  GET    /api/v1/users/profile           → user-service:3003
  GET    /api/v1/analytics/:id           → analytics-service:3004
  POST   /api/v1/exports                 → export-service:3005
  POST   /api/v1/files/upload            → file-service:3006
  POST   /api/v1/notifications           → notification-service:3007
```

## 3. RATE LIMITING STRATEGY

```
API Gateway enforces:

Per IP Address:
  - 1000 requests/minute (public endpoints)
  - 100 requests/minute (auth endpoints)

Per User (authenticated):
  - 5000 requests/minute (standard users)
  - 10000 requests/minute (premium users)
  - Unlimited (admin users)

Per Endpoint:
  - POST /responses: 100 requests/minute per user
  - GET /analytics: 50 requests/minute per user
  - POST /exports: 10 requests/minute per user

Storage: Redis
  Key: rate_limit:{identifier}:{endpoint}
  Value: request_count
  TTL: 60 seconds
```

## 4. ERROR HANDLING & CIRCUIT BREAKER

```typescript
// Service-to-Service calls use circuit breaker pattern

States:
  CLOSED   → Normal operation
  OPEN     → Service unavailable, reject requests
  HALF_OPEN → Testing if service recovered

Triggers:
  - 5 consecutive failures
  - 50% error rate in last 100 requests
  - Response time > 5 seconds

Recovery:
  - HALF_OPEN after 30 seconds
  - If successful → CLOSED
  - If failed → OPEN (retry after 60 seconds)

Fallback:
  - Return cached data if available
  - Return graceful error message
  - Queue for retry
```

## 5. LOGGING & TRACING

```
Distributed Tracing:
  - Jaeger or Zipkin
  - Trace ID propagated across services
  - Log format: [TRACE_ID] [SERVICE] [LEVEL] message

Log Levels:
  DEBUG   → Development only
  INFO    → Important events (user login, response submitted)
  WARN    → Recoverable errors (rate limit exceeded)
  ERROR   → Service errors (DB connection failed)
  FATAL   → System shutdown required

Log Aggregation:
  - ELK Stack (Elasticsearch, Logstash, Kibana)
  - All logs sent to central repository
  - Chinese text properly indexed
```

## 6. DEPLOYMENT ARCHITECTURE

### Development Environment
```yaml
# docker-compose.yml
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_DATABASE: oqs_db
      MYSQL_CHARSET: utf8mb4
    ports:
      - "3306:3306"

  mongodb:
    image: mongo:5.0
    ports:
      - "27017:27017"

  redis:
    image: redis:7.0
    ports:
      - "6379:6379"

  rabbitmq:
    image: rabbitmq:3.11-management
    ports:
      - "5672:5672"
      - "15672:15672"

  api-gateway:
    build: ./apps/api-gateway
    ports:
      - "3000:3000"
    depends_on:
      - questionnaire-service
      - response-service
      - user-service

  questionnaire-service:
    build: ./apps/questionnaire-service
    ports:
      - "3001:3001"
    depends_on:
      - mysql
      - redis
      - rabbitmq

  response-service:
    build: ./apps/response-service
    ports:
      - "3002:3002"
    depends_on:
      - mysql
      - mongodb
      - redis
      - rabbitmq

  user-service:
    build: ./apps/user-service
    ports:
      - "3003:3003"
    depends_on:
      - mysql
      - redis
      - rabbitmq

  # ... other services
```

### Production Environment (Kubernetes)
```yaml
# Namespace
apiVersion: v1
kind: Namespace
metadata:
  name: oqs

---
# Service Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: questionnaire-service
  namespace: oqs
spec:
  replicas: 3
  selector:
    matchLabels:
      app: questionnaire-service
  template:
    metadata:
      labels:
        app: questionnaire-service
    spec:
      containers:
      - name: questionnaire-service
        image: oqs/questionnaire-service:latest
        ports:
        - containerPort: 3001
        - containerPort: 50052  # gRPC
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: mysql-url
        - name: MONGODB_URL
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: mongodb-url
        - name: REDIS_URL
          valueFrom:
            secretKeyRef:
              name: cache-credentials
              key: redis-url
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3001
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3001
          initialDelaySeconds: 10
          periodSeconds: 5

---
# Service Exposure
apiVersion: v1
kind: Service
metadata:
  name: questionnaire-service
  namespace: oqs
spec:
  selector:
    app: questionnaire-service
  ports:
  - name: http
    port: 3001
    targetPort: 3001
  - name: grpc
    port: 50052
    targetPort: 50052
  type: ClusterIP

---
# Horizontal Pod Autoscaler
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: questionnaire-service-hpa
  namespace: oqs
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: questionnaire-service
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

## 7. HEALTH CHECKS & MONITORING

```typescript
// Each service exposes health endpoints

GET /health
Response: { status: "ok", timestamp: "2024-01-01T00:00:00Z" }

GET /ready
Response: {
  status: "ready",
  checks: {
    database: "ok",
    cache: "ok",
    messageQueue: "ok"
  }
}

GET /metrics (Prometheus format)
Response: 
  # HELP http_requests_total Total HTTP requests
  # TYPE http_requests_total counter
  http_requests_total{method="GET",status="200"} 1234
  ...
```

## 8. SCALING STRATEGY

**Horizontal Scaling:**
- API Gateway: 3-10 replicas (stateless)
- Response Service: 5-20 replicas (high load)
- Questionnaire Service: 2-5 replicas (moderate load)
- Analytics Service: 2-5 replicas (batch processing)

**Vertical Scaling:**
- MySQL: Increase memory, CPU, disk
- MongoDB: Sharding by questionnaire_id
- Redis: Cluster mode for high availability

**Load Balancing:**
- Kubernetes Service (internal)
- Nginx Ingress (external)
- Round-robin with health checks

