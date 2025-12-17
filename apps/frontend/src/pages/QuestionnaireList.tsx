import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, Tag, message, Typography, Card, Input, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, BarChartOutlined, SearchOutlined } from '@ant-design/icons';
import { questionnaireApi } from '../services/api';
import type { Questionnaire } from '../types';

const { Title } = Typography;

// 模拟问卷数据
const mockQuestionnaires: Questionnaire[] = [
  { id: '1', title: '客户满意度调查', description: '了解客户对我们产品和服务的满意程度', status: 'published', responseCount: 156, createdAt: '2024-11-15T08:00:00Z', createdBy: 'admin' },
  { id: '2', title: '员工敬业度调查', description: '评估员工的工作满意度和敬业程度', status: 'published', responseCount: 89, createdAt: '2024-11-20T10:30:00Z', createdBy: 'admin' },
  { id: '3', title: '产品反馈问卷', description: '收集用户对新产品功能的反馈意见', status: 'draft', responseCount: 0, createdAt: '2024-12-01T14:15:00Z', createdBy: 'user1' },
  { id: '4', title: '市场调研问卷', description: '了解目标市场的需求和偏好', status: 'published', responseCount: 234, createdAt: '2024-12-05T09:45:00Z', createdBy: 'admin' },
  { id: '5', title: '培训效果评估', description: '评估培训课程的效果和改进建议', status: 'archived', responseCount: 67, createdAt: '2024-10-10T16:20:00Z', createdBy: 'user2' },
  { id: '6', title: '网站用户体验调查', description: '收集用户对网站使用体验的反馈', status: 'published', responseCount: 123, createdAt: '2024-11-25T11:00:00Z', createdBy: 'admin' },
  { id: '7', title: '活动满意度调查', description: '了解参与者对活动的满意程度', status: 'draft', responseCount: 0, createdAt: '2024-12-10T15:30:00Z', createdBy: 'user1' },
  { id: '8', title: '服务质量评估', description: '评估客户服务团队的服务质量', status: 'published', responseCount: 78, createdAt: '2024-11-08T09:00:00Z', createdBy: 'admin' },
];

export default function QuestionnaireList() {
  const navigate = useNavigate();
  const [questionnaires, setQuestionnaires] = useState<Questionnaire[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadQuestionnaires();
  }, []);

  const loadQuestionnaires = async () => {
    try {
      setLoading(true);
      const res = await questionnaireApi.getAll(1, 50);
      if (res.data && res.data.length > 0) {
        setQuestionnaires(res.data);
      } else {
        setQuestionnaires(mockQuestionnaires);
      }
    } catch (error) {
      console.error(error);
      setQuestionnaires(mockQuestionnaires);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await questionnaireApi.delete(id);
      message.success('删除成功');
      loadQuestionnaires();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '问卷标题', dataIndex: 'title', key: 'title', ellipsis: true,
      filteredValue: searchText ? [searchText] : null,
      onFilter: (value: any, record: Questionnaire) => 
        record.title.toLowerCase().includes(value.toLowerCase())
    },
    { title: '描述', dataIndex: 'description', key: 'description', ellipsis: true, width: 200 },
    { title: '状态', dataIndex: 'status', key: 'status', width: 100,
      render: (status: string) => {
        const config = { draft: { color: 'orange', text: '草稿' }, 
          published: { color: 'green', text: '已发布' }, archived: { color: 'default', text: '已归档' } };
        const c = config[status as keyof typeof config];
        return <Tag color={c.color}>{c.text}</Tag>;
      }
    },
    { title: '响应数', dataIndex: 'responseCount', key: 'responseCount', width: 80 },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', width: 120,
      render: (date: string) => new Date(date).toLocaleDateString('zh-CN') },
    { title: '操作', key: 'action', width: 200,
      render: (_: any, record: Questionnaire) => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => navigate(`/questionnaires/${record.id}/fill`)}>
            预览
          </Button>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => navigate(`/questionnaires/${record.id}/edit`)}>
            编辑
          </Button>
          <Button type="link" size="small" icon={<BarChartOutlined />} onClick={() => navigate(`/analytics/${record.id}`)}>
            分析
          </Button>
          <Popconfirm title="确定删除此问卷?" onConfirm={() => handleDelete(record.id)} okText="确定" cancelText="取消">
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      )
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Title level={3}>问卷管理</Title>
        <Space>
          <Input placeholder="搜索问卷" prefix={<SearchOutlined />} value={searchText} 
            onChange={e => setSearchText(e.target.value)} style={{ width: 200 }} />
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/questionnaires/new')}>
            创建问卷
          </Button>
        </Space>
      </div>
      <Card>
        <Table dataSource={questionnaires} columns={columns} rowKey="id" loading={loading}
          pagination={{ pageSize: 10, showTotal: (total) => `共 ${total} 条记录` }} />
      </Card>
    </div>
  );
}

