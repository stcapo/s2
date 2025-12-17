import { useState } from 'react';
import { Card, Row, Col, Tag, Button, Input, Select, Empty, Modal, message } from 'antd';
import { SearchOutlined, EyeOutlined, CopyOutlined, StarOutlined, StarFilled } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Search } = Input;

const QuestionnaireTemplates = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([1, 3]);

  const templates = [
    { id: 1, title: '客户满意度调查', category: 'satisfaction', description: '适用于收集客户对产品或服务的满意度反馈', questionCount: 15, usageCount: 2340, tags: ['满意度', '客户反馈'] },
    { id: 2, title: '员工敬业度调查', category: 'hr', description: '了解员工的工作态度和敬业程度', questionCount: 20, usageCount: 1856, tags: ['HR', '员工调查'] },
    { id: 3, title: '市场调研问卷', category: 'market', description: '收集市场信息和消费者偏好', questionCount: 18, usageCount: 3210, tags: ['市场', '调研'] },
    { id: 4, title: '活动反馈收集', category: 'event', description: '活动结束后收集参与者反馈', questionCount: 10, usageCount: 1523, tags: ['活动', '反馈'] },
    { id: 5, title: '产品需求调研', category: 'product', description: '收集用户对新产品功能的需求', questionCount: 12, usageCount: 987, tags: ['产品', '需求'] },
    { id: 6, title: '课程评价问卷', category: 'education', description: '学生对课程和教师的评价', questionCount: 16, usageCount: 2156, tags: ['教育', '评价'] },
    { id: 7, title: '健康状况调查', category: 'health', description: '收集个人健康和生活习惯信息', questionCount: 25, usageCount: 1234, tags: ['健康', '调查'] },
    { id: 8, title: 'NPS净推荐值', category: 'satisfaction', description: '衡量客户忠诚度的标准问卷', questionCount: 5, usageCount: 4521, tags: ['NPS', '忠诚度'] },
  ];

  const categories = [
    { value: 'all', label: '全部模板' },
    { value: 'satisfaction', label: '满意度调查' },
    { value: 'hr', label: '人力资源' },
    { value: 'market', label: '市场调研' },
    { value: 'event', label: '活动反馈' },
    { value: 'product', label: '产品调研' },
    { value: 'education', label: '教育培训' },
    { value: 'health', label: '健康调查' },
  ];

  const filteredTemplates = category === 'all' ? templates : templates.filter(t => t.category === category);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const useTemplate = (template: any) => {
    Modal.confirm({
      title: '使用此模板',
      content: `确定使用"${template.title}"模板创建新问卷吗？`,
      onOk: () => {
        message.success('模板已应用，正在跳转到编辑器...');
        navigate('/questionnaires/new');
      },
    });
  };

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Search placeholder="搜索模板" style={{ width: 300 }} prefix={<SearchOutlined />} />
          <Select value={category} onChange={setCategory} options={categories} style={{ width: 150 }} />
        </div>
      </Card>

      <Row gutter={[16, 16]}>
        {filteredTemplates.map(template => (
          <Col xs={24} sm={12} lg={8} xl={6} key={template.id}>
            <Card hoverable actions={[
              <Button type="link" icon={<EyeOutlined />} key="preview">预览</Button>,
              <Button type="link" icon={<CopyOutlined />} key="use" onClick={() => useTemplate(template)}>使用</Button>,
              <Button type="link" icon={favorites.includes(template.id) ? <StarFilled style={{ color: '#faad14' }} /> : <StarOutlined />} key="favorite" onClick={() => toggleFavorite(template.id)}>{favorites.includes(template.id) ? '已收藏' : '收藏'}</Button>,
            ]}>
              <Card.Meta
                title={template.title}
                description={
                  <div>
                    <p style={{ height: 40, overflow: 'hidden' }}>{template.description}</p>
                    <div style={{ marginTop: 8 }}>
                      {template.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}
                    </div>
                    <div style={{ marginTop: 8, color: '#999', fontSize: 12 }}>
                      {template.questionCount}题 · {template.usageCount}次使用
                    </div>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {filteredTemplates.length === 0 && <Empty description="暂无模板" />}
    </div>
  );
};

export default QuestionnaireTemplates;

