# Complete Directory Structure

## Root Level

```
oqs-monorepo/
├── apps/                          # Microservices (8 services)
├── libs/                          # Shared libraries
├── docker/                        # Container configurations
├── scripts/                       # Automation scripts
├── docs/                          # Documentation
├── .github/                       # GitHub workflows (CI/CD)
├── .dockerignore
├── .gitignore
├── .env.example
├── docker-compose.yml             # Development environment
├── docker-compose.prod.yml        # Production environment
├── nx.json                        # Nx workspace configuration
├── package.json                   # Monorepo dependencies
├── package-lock.json
├── tsconfig.base.json             # TypeScript base config
├── jest.config.js                 # Jest testing config
├── README.md                      # Project overview
└── CONTRIBUTING.md                # Contribution guidelines
```

## Apps Directory (Microservices)

```
apps/
├── api-gateway/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── rate-limit.middleware.ts
│   │   │   └── logging.middleware.ts
│   │   ├── guards/
│   │   │   ├── jwt.guard.ts
│   │   │   └── rbac.guard.ts
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   └── config/
│   │       └── gateway.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── questionnaire-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── questionnaire/
│   │   │   ├── questionnaire.controller.ts
│   │   │   ├── questionnaire.service.ts
│   │   │   ├── questionnaire.entity.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-questionnaire.dto.ts
│   │   │   │   └── update-questionnaire.dto.ts
│   │   │   └── repository/
│   │   │       └── questionnaire.repository.ts
│   │   ├── question-template/
│   │   │   ├── question-template.controller.ts
│   │   │   ├── question-template.service.ts
│   │   │   └── question-template.entity.ts
│   │   ├── version/
│   │   │   ├── version.service.ts
│   │   │   └── version.entity.ts
│   │   ├── grpc/
│   │   │   ├── questionnaire.proto
│   │   │   └── questionnaire.grpc.ts
│   │   └── config/
│   │       └── database.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── response-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── response/
│   │   │   ├── response.controller.ts
│   │   │   ├── response.service.ts
│   │   │   ├── response.schema.ts (MongoDB)
│   │   │   ├── dto/
│   │   │   │   ├── submit-response.dto.ts
│   │   │   │   └── get-response.dto.ts
│   │   │   └── repository/
│   │   │       ├── response.repository.ts
│   │   │       └── response-metadata.repository.ts
│   │   ├── validation/
│   │   │   ├── response.validator.ts
│   │   │   └── answer.validator.ts
│   │   ├── events/
│   │   │   ├── response-submitted.event.ts
│   │   │   └── response.publisher.ts
│   │   ├── grpc/
│   │   │   ├── response.proto
│   │   │   └── response.grpc.ts
│   │   └── config/
│   │       ├── database.config.ts
│   │       └── messaging.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── user-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── user/
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   ├── user.entity.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-user.dto.ts
│   │   │   │   └── update-user.dto.ts
│   │   │   └── repository/
│   │   │       └── user.repository.ts
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── jwt.strategy.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   ├── role/
│   │   │   ├── role.service.ts
│   │   │   ├── role.entity.ts
│   │   │   └── repository/
│   │   │       └── role.repository.ts
│   │   ├── permission/
│   │   │   ├── permission.service.ts
│   │   │   ├── permission.entity.ts
│   │   │   └── repository/
│   │   │       └── permission.repository.ts
│   │   ├── grpc/
│   │   │   ├── user.proto
│   │   │   └── user.grpc.ts
│   │   └── config/
│   │       └── database.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── analytics-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── analytics/
│   │   │   ├── analytics.controller.ts
│   │   │   ├── analytics.service.ts
│   │   │   ├── analytics.schema.ts (MongoDB)
│   │   │   └── repository/
│   │   │       └── analytics.repository.ts
│   │   ├── aggregation/
│   │   │   ├── aggregation.service.ts
│   │   │   └── aggregators/
│   │   │       ├── response-rate.aggregator.ts
│   │   │       ├── completion-time.aggregator.ts
│   │   │       └── demographics.aggregator.ts
│   │   ├── events/
│   │   │   ├── response-submitted.listener.ts
│   │   │   └── analytics.publisher.ts
│   │   └── config/
│   │       ├── database.config.ts
│   │       └── messaging.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── export-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── export/
│   │   │   ├── export.controller.ts
│   │   │   ├── export.service.ts
│   │   │   ├── export.entity.ts
│   │   │   └── repository/
│   │   │       └── export.repository.ts
│   │   ├── formatters/
│   │   │   ├── excel.formatter.ts
│   │   │   ├── pdf.formatter.ts
│   │   │   ├── json.formatter.ts
│   │   │   └── csv.formatter.ts
│   │   ├── jobs/
│   │   │   ├── export.job.ts
│   │   │   └── job.queue.ts
│   │   ├── events/
│   │   │   ├── export-requested.listener.ts
│   │   │   └── export.publisher.ts
│   │   └── config/
│   │       ├── database.config.ts
│   │       └── messaging.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── notification-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── notification/
│   │   │   ├── notification.controller.ts
│   │   │   ├── notification.service.ts
│   │   │   ├── notification.entity.ts
│   │   │   └── repository/
│   │   │       ├── notification.repository.ts
│   │   │       └── notification-template.repository.ts
│   │   ├── channels/
│   │   │   ├── email.channel.ts
│   │   │   ├── sms.channel.ts
│   │   │   └── in-app.channel.ts
│   │   ├── events/
│   │   │   ├── response-submitted.listener.ts
│   │   │   ├── user-created.listener.ts
│   │   │   └── notification.publisher.ts
│   │   ├── queue/
│   │   │   ├── notification.queue.ts
│   │   │   └── notification.worker.ts
│   │   └── config/
│   │       ├── database.config.ts
│   │       └── messaging.config.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
└── file-service/
    ├── src/
    │   ├── main.ts
    │   ├── app.module.ts
    │   ├── file/
    │   │   ├── file.controller.ts
    │   │   ├── file.service.ts
    │   │   ├── file.entity.ts
    │   │   └── repository/
    │   │       └── file.repository.ts
    │   ├── upload/
    │   │   ├── upload.service.ts
    │   │   ├── upload.validator.ts
    │   │   └── storage/
    │   │       ├── local.storage.ts
    │   │       └── s3.storage.ts
    │   ├── grpc/
    │   │   ├── file.proto
    │   │   └── file.grpc.ts
    │   └── config/
    │       ├── database.config.ts
    │       └── storage.config.ts
    ├── Dockerfile
    ├── package.json
    └── tsconfig.json
```

## Libs Directory (Shared Libraries)

```
libs/
├── common/
│   ├── src/
│   │   ├── constants/
│   │   │   ├── error-codes.ts
│   │   │   ├── http-status.ts
│   │   │   └── messages.ts (Chinese)
│   │   ├── utils/
│   │   │   ├── string.util.ts
│   │   │   ├── date.util.ts
│   │   │   ├── validation.util.ts
│   │   │   └── charset.util.ts (UTF-8 validation)
│   │   ├── decorators/
│   │   │   ├── public.decorator.ts
│   │   │   └── roles.decorator.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── database/
│   ├── src/
│   │   ├── mysql/
│   │   │   ├── mysql.module.ts
│   │   │   ├── mysql.config.ts
│   │   │   ├── migrations/
│   │   │   │   ├── 001-create-users.ts
│   │   │   │   ├── 002-create-questionnaires.ts
│   │   │   │   └── ...
│   │   │   └── seeds/
│   │   │       └── index.ts
│   │   ├── mongodb/
│   │   │   ├── mongodb.module.ts
│   │   │   ├── mongodb.config.ts
│   │   │   └── indexes/
│   │   │       ├── responses.index.ts
│   │   │       └── analytics.index.ts
│   │   ├── redis/
│   │   │   ├── redis.module.ts
│   │   │   ├── redis.config.ts
│   │   │   └── redis.service.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── auth/
│   ├── src/
│   │   ├── jwt/
│   │   │   ├── jwt.module.ts
│   │   │   ├── jwt.service.ts
│   │   │   └── jwt.strategy.ts
│   │   ├── rbac/
│   │   │   ├── rbac.module.ts
│   │   │   ├── rbac.service.ts
│   │   │   └── rbac.guard.ts
│   │   ├── guards/
│   │   │   ├── jwt.guard.ts
│   │   │   └── roles.guard.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── dto/
│   ├── src/
│   │   ├── user.dto.ts
│   │   ├── questionnaire.dto.ts
│   │   ├── response.dto.ts
│   │   ├── analytics.dto.ts
│   │   ├── export.dto.ts
│   │   ├── notification.dto.ts
│   │   ├── file.dto.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── entities/
│   ├── src/
│   │   ├── user.entity.ts
│   │   ├── questionnaire.entity.ts
│   │   ├── response.entity.ts
│   │   ├── role.entity.ts
│   │   ├── permission.entity.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── messaging/
│   ├── src/
│   │   ├── rabbitmq/
│   │   │   ├── rabbitmq.module.ts
│   │   │   ├── rabbitmq.config.ts
│   │   │   ├── rabbitmq.service.ts
│   │   │   └── decorators/
│   │   │       ├── event-handler.decorator.ts
│   │   │       └── event-publisher.decorator.ts
│   │   ├── events/
│   │   │   ├── questionnaire.events.ts
│   │   │   ├── response.events.ts
│   │   │   ├── user.events.ts
│   │   │   ├── export.events.ts
│   │   │   └── notification.events.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── logger/
│   ├── src/
│   │   ├── logger.module.ts
│   │   ├── logger.service.ts
│   │   ├── formatters/
│   │   │   ├── json.formatter.ts
│   │   │   └── chinese.formatter.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
└── mock-data/
    ├── src/
    │   ├── factories/
    │   │   ├── user.factory.ts
    │   │   ├── questionnaire.factory.ts
    │   │   ├── response.factory.ts
    │   │   ├── analytics.factory.ts
    │   │   └── index.ts
    │   ├── generators/
    │   │   ├── chinese-names.ts
    │   │   ├── chinese-text.ts
    │   │   ├── realistic-responses.ts
    │   │   ├── timestamps.ts
    │   │   └── index.ts
    │   ├── seeds/
    │   │   ├── seed-users.ts
    │   │   ├── seed-questionnaires.ts
    │   │   ├── seed-responses.ts
    │   │   ├── seed-analytics.ts
    │   │   └── index.ts
    │   ├── data/
    │   │   ├── chinese-names.json
    │   │   ├── survey-templates.json
    │   │   ├── response-patterns.json
    │   │   └── departments.json
    │   └── index.ts
    ├── package.json
    └── tsconfig.json
```

## Docker Directory

```
docker/
├── docker-compose.yml
├── docker-compose.prod.yml
├── services/
│   ├── api-gateway.Dockerfile
│   ├── questionnaire-service.Dockerfile
│   ├── response-service.Dockerfile
│   ├── user-service.Dockerfile
│   ├── analytics-service.Dockerfile
│   ├── export-service.Dockerfile
│   ├── notification-service.Dockerfile
│   ├── file-service.Dockerfile
│   ├── mysql.Dockerfile
│   ├── mongodb.Dockerfile
│   └── redis.Dockerfile
├── nginx/
│   ├── nginx.conf
│   └── Dockerfile
└── k8s/
    ├── namespace.yaml
    ├── configmap.yaml
    ├── secrets.yaml
    ├── services/
    │   ├── api-gateway-deployment.yaml
    │   ├── questionnaire-service-deployment.yaml
    │   ├── response-service-deployment.yaml
    │   ├── user-service-deployment.yaml
    │   ├── analytics-service-deployment.yaml
    │   ├── export-service-deployment.yaml
    │   ├── notification-service-deployment.yaml
    │   └── file-service-deployment.yaml
    ├── databases/
    │   ├── mysql-statefulset.yaml
    │   ├── mongodb-statefulset.yaml
    │   └── redis-statefulset.yaml
    ├── ingress.yaml
    └── hpa.yaml
```

## Scripts Directory

```
scripts/
├── seed-mock-data.sh              # Populate all mock data
├── migrate-databases.sh           # Run all migrations
├── health-check.sh                # Verify service health
├── build-services.sh              # Build all Docker images
├── start-dev.sh                   # Start development environment
├── stop-dev.sh                    # Stop development environment
├── deploy-staging.sh              # Deploy to staging
├── deploy-production.sh           # Deploy to production
├── backup-databases.sh            # Backup all databases
└── restore-databases.sh           # Restore from backup
```

## Docs Directory

```
docs/
├── ARCHITECTURE.md                # Overall architecture
├── DATABASE_SCHEMA.md             # Database design & charset
├── COMMUNICATION_STRATEGY.md      # Inter-service communication
├── MOCK_DATA_STRATEGY.md          # Mock data generation
├── DESIGN_SUMMARY.md              # Executive summary
├── API_SPEC.md                    # OpenAPI specifications
├── DEPLOYMENT.md                  # Production deployment
├── TROUBLESHOOTING.md             # Common issues & solutions
├── PERFORMANCE.md                 # Performance tuning
└── SECURITY.md                    # Security best practices
```

## Total Structure Summary

```
Total Directories: 50+
Total Files: 200+
Microservices: 8
Shared Libraries: 8
Database Systems: 3 (MySQL, MongoDB, Redis)
Message Queue: 1 (RabbitMQ)
Observability Tools: 3 (Jaeger, Prometheus, ELK)
```

