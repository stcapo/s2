import { Card, Row, Col, Statistic, Timeline, Divider, Tag, Avatar, List } from 'antd';
import { CheckCircleOutlined, TeamOutlined, FileTextOutlined, GlobalOutlined, SafetyOutlined, RocketOutlined } from '@ant-design/icons';

const About = () => {
  const features = [
    { icon: <FileTextOutlined style={{ fontSize: 32, color: '#1890ff' }} />, title: '丰富题型', desc: '支持单选、多选、填空、评分、矩阵等20+题型' },
    { icon: <GlobalOutlined style={{ fontSize: 32, color: '#52c41a' }} />, title: '多端适配', desc: '完美支持PC、平板、手机等多种设备' },
    { icon: <SafetyOutlined style={{ fontSize: 32, color: '#faad14' }} />, title: '数据安全', desc: '企业级数据加密，保障信息安全' },
    { icon: <RocketOutlined style={{ fontSize: 32, color: '#722ed1' }} />, title: '智能分析', desc: 'AI驱动的数据分析，自动生成报告' },
  ];

  const milestones = [
    { time: '2024.12', title: 'OQS 2.0 发布', desc: '全新架构，性能提升200%' },
    { time: '2024.06', title: '用户突破100万', desc: '感谢每一位用户的支持' },
    { time: '2024.01', title: 'AI分析功能上线', desc: '智能生成分析报告' },
    { time: '2023.06', title: 'OQS 1.0 正式发布', desc: '开启问卷调查新体验' },
  ];

  const team = [
    { name: '张三', role: '产品负责人', avatar: 'Z' },
    { name: '李四', role: '技术负责人', avatar: 'L' },
    { name: '王五', role: '设计负责人', avatar: 'W' },
    { name: '赵六', role: '运营负责人', avatar: 'Z' },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16, textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <h1 style={{ color: '#fff', fontSize: 36, marginBottom: 8 }}>OQS 问卷调查系统</h1>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, marginBottom: 24 }}>专业、高效、智能的在线问卷平台</p>
        <Tag color="blue" style={{ fontSize: 14, padding: '4px 12px' }}>版本 2.0.0</Tag>
      </Card>

      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}><Card><Statistic title="累计用户" value={1000000} prefix={<TeamOutlined />} suffix="+" /></Card></Col>
        <Col span={6}><Card><Statistic title="问卷数量" value={5000000} prefix={<FileTextOutlined />} suffix="+" /></Card></Col>
        <Col span={6}><Card><Statistic title="回收答卷" value={100000000} prefix={<CheckCircleOutlined />} suffix="+" /></Card></Col>
        <Col span={6}><Card><Statistic title="服务企业" value={10000} prefix={<GlobalOutlined />} suffix="+" /></Card></Col>
      </Row>

      <Card title="产品特性" style={{ marginBottom: 16 }}>
        <Row gutter={32}>
          {features.map((f, i) => (
            <Col span={6} key={i} style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: 16 }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p style={{ color: '#666' }}>{f.desc}</p>
            </Col>
          ))}
        </Row>
      </Card>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="发展历程" style={{ height: '100%' }}>
            <Timeline mode="left" items={milestones.map(m => ({
              label: m.time,
              children: <><strong>{m.title}</strong><p style={{ color: '#666', margin: 0 }}>{m.desc}</p></>,
            }))} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="核心团队" style={{ marginBottom: 16 }}>
            <List
              dataSource={team}
              renderItem={item => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar style={{ backgroundColor: '#1890ff' }}>{item.avatar}</Avatar>}
                    title={item.name}
                    description={item.role}
                  />
                </List.Item>
              )}
            />
          </Card>
          <Card title="联系方式">
            <p><strong>官网：</strong>https://oqs.example.com</p>
            <p><strong>邮箱：</strong>contact@oqs.com</p>
            <p><strong>地址：</strong>北京市海淀区xxx大厦</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default About;

