#!/bin/bash
# OQS 在线问卷系统 - 一键启动脚本

set -e

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_ROOT"

echo "=== OQS 在线问卷系统启动 ==="
echo ""

# 检查 Docker 是否运行
if ! docker info > /dev/null 2>&1; then
    echo "错误: Docker 未运行，请先启动 Docker"
    exit 1
fi

# 启动数据库
echo ">>> 启动数据库服务..."
docker-compose -f docker-compose.yml up -d postgres mongodb redis
echo "等待数据库启动..."
sleep 5

# 安装依赖
echo ""
echo ">>> 安装依赖..."
cd "$PROJECT_ROOT/apps/questionnaire-service" && npm install --legacy-peer-deps --silent &
cd "$PROJECT_ROOT/apps/response-service" && npm install --legacy-peer-deps --silent &
cd "$PROJECT_ROOT/apps/user-service" && npm install --legacy-peer-deps --silent &
cd "$PROJECT_ROOT/apps/analytics-service" && npm install --legacy-peer-deps --silent &
cd "$PROJECT_ROOT/apps/api-gateway" && npm install --legacy-peer-deps --silent &
cd "$PROJECT_ROOT/apps/frontend" && npm install --legacy-peer-deps --silent &
wait
echo "依赖安装完成"

# 启动后端服务
echo ""
echo ">>> 启动后端服务..."
cd "$PROJECT_ROOT/apps/questionnaire-service" && npm run dev &
cd "$PROJECT_ROOT/apps/response-service" && npm run dev &
cd "$PROJECT_ROOT/apps/user-service" && npm run dev &
cd "$PROJECT_ROOT/apps/analytics-service" && npm run dev &
sleep 3
cd "$PROJECT_ROOT/apps/api-gateway" && npm run dev &

# 启动前端
echo ""
echo ">>> 启动前端服务..."
cd "$PROJECT_ROOT/apps/frontend" && npm run dev &

echo ""
echo "=== 服务启动中... ==="
echo ""
echo "服务地址:"
echo "  - 前端:           http://localhost:5173"
echo "  - API网关:        http://localhost:8000"
echo "  - 问卷服务:       http://localhost:3001"
echo "  - 响应服务:       http://localhost:3002"
echo "  - 用户服务:       http://localhost:3003"
echo "  - 分析服务:       http://localhost:3004"
echo ""
echo "按 Ctrl+C 停止所有服务"

wait

