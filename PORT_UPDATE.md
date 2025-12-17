# API Gateway Port Update

## 🔄 Port Change: 3000 → 8000

### Reason
Port 3000 was already in use by another service (http-server). To avoid conflicts and respect existing services, the API Gateway has been moved to port **8000**.

### What Changed

#### 1. Docker Compose Configuration
- **File**: `docker-compose.yml`
- **Change**: API Gateway port mapping changed from `3000:3000` to `8000:8000`
- **Environment Variable**: `API_GATEWAY_PORT` changed from `3000` to `8000`

#### 2. Environment Variables
- **File**: `.env.example`
- **Change**: `API_GATEWAY_PORT=3000` → `API_GATEWAY_PORT=8000`

#### 3. API Gateway Main Entry Point
- **File**: `apps/api-gateway/src/main.ts`
- **Change**: Default port changed from `3000` to `8000`

#### 4. Documentation Updates
- **Files Updated**:
  - `QUICKSTART.md` - All curl examples updated to use port 8000
  - `FINAL_SUMMARY.md` - Architecture diagram and examples updated
  - `STEPS_7_12_SUMMARY.md` - Test examples updated

### How to Use

#### Start the System
```bash
# Copy environment file
cp .env.example .env

# Start all services
docker-compose up -d

# API Gateway will be available on port 8000
```

#### Access the API Gateway
```bash
# Health check
curl http://localhost:8000/health

# Service info
curl http://localhost:8000/info

# All API endpoints go through port 8000
curl http://localhost:8000/api/v1/users
curl http://localhost:8000/api/v1/questionnaires
curl http://localhost:8000/api/v1/responses
# ... etc
```

### Microservice Ports (Unchanged)
- User Service: 3003
- Questionnaire Service: 3001
- Response Service: 3002
- Analytics Service: 3004
- Export Service: 3005
- File Service: 3006
- Notification Service: 3007
- **API Gateway: 8000** (changed from 3000)

### Available Ports
If port 8000 is also in use, you can change it to any of these available ports:
- 8001, 8002, 8003, 8004, 8005
- 9000, 9001, 9002, etc.

Just update:
1. `docker-compose.yml` - Change the port mapping
2. `.env` - Change `API_GATEWAY_PORT` value
3. Restart the services: `docker-compose restart api-gateway`

---

**Status**: ✅ Port updated to 8000
**Date**: 2024-12-16
**Reason**: Avoid conflict with existing service on port 3000

