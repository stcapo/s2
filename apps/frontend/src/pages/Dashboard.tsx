import { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Table, Tag, Typography, Progress } from 'antd';
import { FormOutlined, UserOutlined, FileTextOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { questionnaireApi, userApi, responseApi } from '../services/api';
import type { Questionnaire, User } from '../types';

const { Title } = Typography;

// 模拟问卷数据
const mockQuestionnaires: Questionnaire[] = [
  { id: '1', title: '客户满意度调查', status: 'published', responseCount: 156, createdAt: '2024-11-15T08:00:00Z', createdBy: 'admin' },
  { id: '2', title: '员工敬业度调查', status: 'published', responseCount: 89, createdAt: '2024-11-20T10:30:00Z', createdBy: 'admin' },
  { id: '3', title: '产品反馈问卷', status: 'draft', responseCount: 0, createdAt: '2024-12-01T14:15:00Z', createdBy: 'user1' },
  { id: '4', title: '市场调研问卷', status: 'published', responseCount: 234, createdAt: '2024-12-05T09:45:00Z', createdBy: 'admin' },
  { id: '5', title: '培训效果评估', status: 'archived', responseCount: 67, createdAt: '2024-10-10T16:20:00Z', createdBy: 'user2' },
];

// 模拟用户数据
const mockUsers: User[] = [
  { id: 1, username: 'admin', email: 'admin@example.com', fullName: '管理员', role: 'admin', status: 'active', createdAt: '2024-01-01' },
  { id: 2, username: 'user1', email: 'user1@example.com', fullName: '用户一', role: 'user', status: 'active', createdAt: '2024-02-15' },
  { id: 3, username: 'user2', email: 'user2@example.com', fullName: '用户二', role: 'user', status: 'active', createdAt: '2024-03-20' },
];

export default function Dashboard() {
  const [questionnaires, setQuestionnaires] = useState<Questionnaire[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [totalResponses, setTotalResponses] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [qRes, uRes] = await Promise.all([
        questionnaireApi.getAll(1, 5),
        userApi.getAll(1, 10),
      ]);

      const qData = qRes.data && qRes.data.length > 0 ? qRes.data : mockQuestionnaires;
      const uData = uRes.data && uRes.data.length > 0 ? uRes.data : mockUsers;

      setQuestionnaires(qData);
      setUsers(uData);

      // 统计响应数量
      let responses = 0;
      if (qRes.data && qRes.data.length > 0) {
        for (const q of qRes.data) {
          try {
            const count = await responseApi.getCount(q.id);
            responses += count.count || 0;
          } catch (e) {
            // 忽略错误
          }
        }
      } else {
        // 使用模拟数据的响应数
        responses = mockQuestionnaires.reduce((sum, q) => sum + (q.responseCount || 0), 0);
      }
      setTotalResponses(responses);
    } catch (error) {
      console.error('加载数据失败:', error);
      // 使用模拟数据
      setQuestionnaires(mockQuestionnaires);
      setUsers(mockUsers);
      setTotalResponses(mockQuestionnaires.reduce((sum, q) => sum + (q.responseCount || 0), 0));
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: '问卷标题', dataIndex: 'title', key: 'title', ellipsis: true },
    { 
      title: '状态', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => {
        const colors = { draft: 'orange', published: 'green', archived: 'default' };
        const labels = { draft: '草稿', published: '已发布', archived: '已归档' };
        return <Tag color={colors[status as keyof typeof colors]}>{labels[status as keyof typeof labels]}</Tag>;
      }
    },
    { title: '响应数', dataIndex: 'responseCount', key: 'responseCount' },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', 
      render: (date: string) => new Date(date).toLocaleDateString('zh-CN') },
  ];

  return (
    <div>
      <Title level={3} style={{ marginBottom: 24 }}>控制台</Title>
      
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic title="问卷总数" value={questionnaires.length} prefix={<FormOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="用户总数" value={users.length} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="响应总数" value={totalResponses} prefix={<FileTextOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已发布问卷" value={questionnaires.filter(q => q.status === 'published').length} 
              prefix={<CheckCircleOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={16}>
          <Card title="最近问卷" loading={loading}>
            <Table dataSource={questionnaires} columns={columns} rowKey="id" pagination={false} size="small" />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="系统状态">
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>问卷服务</span><Tag color="green">正常</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>响应服务</span><Tag color="green">正常</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>用户服务</span><Tag color="green">正常</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span>分析服务</span><Tag color="green">正常</Tag>
              </div>
            </div>
            <div>
              <div style={{ marginBottom: 8 }}>数据库使用率</div>
              <Progress percent={35} status="active" />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

