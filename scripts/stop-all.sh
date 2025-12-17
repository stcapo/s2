#!/bin/bash
# OQS 在线问卷系统 - 停止所有服务

echo "=== 停止 OQS 服务 ==="

# 停止 Node.js 进程
echo ">>> 停止 Node.js 服务..."
pkill -f "node.*questionnaire-service" 2>/dev/null || true
pkill -f "node.*response-service" 2>/dev/null || true
pkill -f "node.*user-service" 2>/dev/null || true
pkill -f "node.*analytics-service" 2>/dev/null || true
pkill -f "node.*api-gateway" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

# 停止 Docker 容器
echo ">>> 停止 Docker 容器..."
cd "$(dirname "$0")/.."
docker-compose down 2>/dev/null || true

echo ""
echo "=== 所有服务已停止 ==="

