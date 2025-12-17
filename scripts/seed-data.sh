#!/bin/bash
# OQS 测试数据初始化脚本
# 创建问卷、问题和响应数据

API_BASE="http://localhost:8000/api/v1"
QUESTIONNAIRE_API="http://localhost:3001/api/v1/questionnaires"
RESPONSE_API="http://localhost:3002/api/v1/responses"
USER_API="http://localhost:3003/api/v1/users"

echo "=== OQS 测试数据初始化 ==="
echo ""

# 创建用户
echo ">>> 创建测试用户..."
curl -s -X POST "$USER_API" -H "Content-Type: application/json" -d '{"username":"admin","email":"admin@oqs.com","fullName":"系统管理员","password":"admin123","role":"admin"}'
curl -s -X POST "$USER_API" -H "Content-Type: application/json" -d '{"username":"lisi","email":"lisi@example.com","fullName":"李四","password":"123456","role":"user"}'
curl -s -X POST "$USER_API" -H "Content-Type: application/json" -d '{"username":"wangwu","email":"wangwu@example.com","fullName":"王五","password":"123456","role":"user"}'
curl -s -X POST "$USER_API" -H "Content-Type: application/json" -d '{"username":"zhaoliu","email":"zhaoliu@example.com","fullName":"赵六","password":"123456","role":"respondent"}'
echo ""

# 问卷1：客户满意度调查
echo ">>> 创建问卷1：客户满意度调查..."
Q1=$(curl -s -X POST "$QUESTIONNAIRE_API" -H "Content-Type: application/json" -d '{
  "title": "客户满意度调查",
  "description": "感谢您使用我们的产品！请花几分钟时间完成这份调查，帮助我们改进服务质量。",
  "creatorId": 1,
  "status": "published",
  "metadata": {
    "questions": [
      {"id":"q1","type":"single","title":"您对我们产品的整体满意度如何？","required":true,"options":[{"id":"o1","label":"非常满意","value":"5"},{"id":"o2","label":"满意","value":"4"},{"id":"o3","label":"一般","value":"3"},{"id":"o4","label":"不满意","value":"2"},{"id":"o5","label":"非常不满意","value":"1"}]},
      {"id":"q2","type":"single","title":"您使用我们产品多长时间了？","required":true,"options":[{"id":"o1","label":"不到1个月","value":"1"},{"id":"o2","label":"1-6个月","value":"2"},{"id":"o3","label":"6个月-1年","value":"3"},{"id":"o4","label":"1年以上","value":"4"}]},
      {"id":"q3","type":"multiple","title":"您最喜欢产品的哪些功能？（多选）","required":true,"options":[{"id":"o1","label":"界面简洁","value":"1"},{"id":"o2","label":"功能丰富","value":"2"},{"id":"o3","label":"响应速度快","value":"3"},{"id":"o4","label":"客服支持好","value":"4"},{"id":"o5","label":"价格实惠","value":"5"}]},
      {"id":"q4","type":"single","title":"您会向朋友推荐我们的产品吗？","required":true,"options":[{"id":"o1","label":"肯定会","value":"5"},{"id":"o2","label":"可能会","value":"4"},{"id":"o3","label":"不确定","value":"3"},{"id":"o4","label":"可能不会","value":"2"},{"id":"o5","label":"肯定不会","value":"1"}]},
      {"id":"q5","type":"text","title":"您对我们有什么建议或意见？","required":false}
    ]
  }
}')
Q1_ID=$(echo $Q1 | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
echo "问卷1 ID: $Q1_ID"

# 问卷2：员工工作满意度调查
echo ">>> 创建问卷2：员工工作满意度调查..."
Q2=$(curl -s -X POST "$QUESTIONNAIRE_API" -H "Content-Type: application/json" -d '{
  "title": "员工工作满意度调查",
  "description": "为了更好地了解员工的工作状态和需求，请认真填写此调查问卷，您的反馈对我们非常重要。",
  "creatorId": 1,
  "status": "published",
  "metadata": {
    "questions": [
      {"id":"q1","type":"single","title":"您对当前工作环境的满意度如何？","required":true,"options":[{"id":"o1","label":"非常满意","value":"5"},{"id":"o2","label":"满意","value":"4"},{"id":"o3","label":"一般","value":"3"},{"id":"o4","label":"不满意","value":"2"},{"id":"o5","label":"非常不满意","value":"1"}]},
      {"id":"q2","type":"single","title":"您认为团队协作氛围如何？","required":true,"options":[{"id":"o1","label":"非常好","value":"5"},{"id":"o2","label":"好","value":"4"},{"id":"o3","label":"一般","value":"3"},{"id":"o4","label":"较差","value":"2"},{"id":"o5","label":"很差","value":"1"}]},
      {"id":"q3","type":"multiple","title":"您认为公司哪些方面需要改进？（多选）","required":true,"options":[{"id":"o1","label":"薪酬福利","value":"1"},{"id":"o2","label":"职业发展","value":"2"},{"id":"o3","label":"工作环境","value":"3"},{"id":"o4","label":"管理制度","value":"4"},{"id":"o5","label":"培训机会","value":"5"}]},
      {"id":"q4","type":"single","title":"您对直属上级的管理方式满意吗？","required":true,"options":[{"id":"o1","label":"非常满意","value":"5"},{"id":"o2","label":"满意","value":"4"},{"id":"o3","label":"一般","value":"3"},{"id":"o4","label":"不满意","value":"2"},{"id":"o5","label":"非常不满意","value":"1"}]},
      {"id":"q5","type":"text","title":"请分享您对公司发展的建议：","required":false}
    ]
  }
}')
Q2_ID=$(echo $Q2 | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
echo "问卷2 ID: $Q2_ID"

# 问卷3：市场调研问卷
echo ">>> 创建问卷3：市场调研问卷..."
Q3=$(curl -s -X POST "$QUESTIONNAIRE_API" -H "Content-Type: application/json" -d '{
  "title": "新产品市场调研",
  "description": "我们正在开发一款新产品，希望了解您的需求和偏好，以便为您提供更好的服务。",
  "creatorId": 1,
  "status": "published",
  "metadata": {
    "questions": [
      {"id":"q1","type":"single","title":"您的年龄段是？","required":true,"options":[{"id":"o1","label":"18岁以下","value":"1"},{"id":"o2","label":"18-25岁","value":"2"},{"id":"o3","label":"26-35岁","value":"3"},{"id":"o4","label":"36-45岁","value":"4"},{"id":"o5","label":"46岁以上","value":"5"}]},
      {"id":"q2","type":"single","title":"您的月收入水平是？","required":true,"options":[{"id":"o1","label":"5000元以下","value":"1"},{"id":"o2","label":"5000-10000元","value":"2"},{"id":"o3","label":"10000-20000元","value":"3"},{"id":"o4","label":"20000-50000元","value":"4"},{"id":"o5","label":"50000元以上","value":"5"}]},
      {"id":"q3","type":"multiple","title":"您通常通过哪些渠道了解新产品？（多选）","required":true,"options":[{"id":"o1","label":"社交媒体","value":"1"},{"id":"o2","label":"朋友推荐","value":"2"},{"id":"o3","label":"电视广告","value":"3"},{"id":"o4","label":"网络搜索","value":"4"},{"id":"o5","label":"线下活动","value":"5"}]},
      {"id":"q4","type":"single","title":"您购买产品时最看重什么？","required":true,"options":[{"id":"o1","label":"价格","value":"1"},{"id":"o2","label":"质量","value":"2"},{"id":"o3","label":"品牌","value":"3"},{"id":"o4","label":"口碑","value":"4"},{"id":"o5","label":"售后服务","value":"5"}]},
      {"id":"q5","type":"text","title":"您希望新产品具备哪些功能？","required":false}
    ]
  }
}')
Q3_ID=$(echo $Q3 | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4)
echo "问卷3 ID: $Q3_ID"

echo ""
echo ">>> 生成响应数据..."

# 为问卷1生成20条响应
for i in $(seq 1 20); do
  S1=$((RANDOM % 5 + 1))
  S2=$((RANDOM % 4 + 1))
  M1=$((RANDOM % 5 + 1))
  M2=$((RANDOM % 5 + 1))
  S3=$((RANDOM % 5 + 1))
  curl -s -X POST "$RESPONSE_API" -H "Content-Type: application/json" -d "{
    \"questionnaireId\": \"$Q1_ID\",
    \"respondentId\": \"user_$i\",
    \"answers\": [
      {\"questionId\": \"q1\", \"value\": \"$S1\"},
      {\"questionId\": \"q2\", \"value\": \"$S2\"},
      {\"questionId\": \"q3\", \"value\": [\"$M1\", \"$M2\"]},
      {\"questionId\": \"q4\", \"value\": \"$S3\"},
      {\"questionId\": \"q5\", \"value\": \"建议$i: 希望能增加更多功能\"}
    ]
  }" > /dev/null
done
echo "问卷1: 20条响应已生成"

# 为问卷2生成15条响应
for i in $(seq 1 15); do
  S1=$((RANDOM % 5 + 1))
  S2=$((RANDOM % 5 + 1))
  M1=$((RANDOM % 5 + 1))
  M2=$((RANDOM % 5 + 1))
  S3=$((RANDOM % 5 + 1))
  curl -s -X POST "$RESPONSE_API" -H "Content-Type: application/json" -d "{
    \"questionnaireId\": \"$Q2_ID\",
    \"respondentId\": \"emp_$i\",
    \"answers\": [
      {\"questionId\": \"q1\", \"value\": \"$S1\"},
      {\"questionId\": \"q2\", \"value\": \"$S2\"},
      {\"questionId\": \"q3\", \"value\": [\"$M1\", \"$M2\"]},
      {\"questionId\": \"q4\", \"value\": \"$S3\"},
      {\"questionId\": \"q5\", \"value\": \"建议加强培训和职业发展\"}
    ]
  }" > /dev/null
done
echo "问卷2: 15条响应已生成"

# 为问卷3生成15条响应
for i in $(seq 1 15); do
  S1=$((RANDOM % 5 + 1))
  S2=$((RANDOM % 5 + 1))
  M1=$((RANDOM % 5 + 1))
  M2=$((RANDOM % 5 + 1))
  S3=$((RANDOM % 5 + 1))
  curl -s -X POST "$RESPONSE_API" -H "Content-Type: application/json" -d "{
    \"questionnaireId\": \"$Q3_ID\",
    \"respondentId\": \"survey_$i\",
    \"answers\": [
      {\"questionId\": \"q1\", \"value\": \"$S1\"},
      {\"questionId\": \"q2\", \"value\": \"$S2\"},
      {\"questionId\": \"q3\", \"value\": [\"$M1\", \"$M2\"]},
      {\"questionId\": \"q4\", \"value\": \"$S3\"},
      {\"questionId\": \"q5\", \"value\": \"希望产品更加智能化\"}
    ]
  }" > /dev/null
done
echo "问卷3: 15条响应已生成"

echo ""
echo "=== 测试数据初始化完成 ==="
echo "总计: 3个问卷, 50条响应, 8个用户"

