import { Card, Collapse, Input, Row, Col, Button, List, Tag, Divider } from 'antd';
import { SearchOutlined, BookOutlined, VideoCameraOutlined, QuestionCircleOutlined, CustomerServiceOutlined } from '@ant-design/icons';

const Help = () => {
  const faqItems = [
    { key: '1', label: '如何创建一个新问卷？', children: <p>进入"问卷管理"页面，点击"新建问卷"按钮，选择空白问卷或从模板创建。您可以添加各种题型，设置问卷标题和描述，完成后点击"发布"即可。</p> },
    { key: '2', label: '如何分享问卷给他人填写？', children: <p>在问卷列表中，点击问卷的"分享"按钮，您可以获取问卷链接、二维码，或通过邮件邀请特定用户填写。</p> },
    { key: '3', label: '如何查看问卷的统计数据？', children: <p>进入"数据分析"页面，选择要查看的问卷，系统会自动生成统计图表和数据分析报告。</p> },
    { key: '4', label: '如何导出问卷数据？', children: <p>在"报表导出"页面，选择问卷和导出格式（Excel、PDF等），点击"开始导出"按钮即可下载数据。</p> },
    { key: '5', label: '问卷可以设置答题时间限制吗？', children: <p>可以。在问卷设置中，您可以设置问卷的开始时间、截止时间，以及单次答题的时间限制。</p> },
    { key: '6', label: '如何防止重复填写？', children: <p>在问卷分享设置中，您可以选择"需要登录后填写"或"禁止重复填写"选项来防止重复提交。</p> },
  ];

  const quickGuides = [
    { title: '快速入门指南', description: '5分钟了解如何创建和发布问卷', icon: <BookOutlined />, tag: '推荐' },
    { title: '问卷设计技巧', description: '提高问卷回收率的10个技巧', icon: <BookOutlined /> },
    { title: '数据分析教程', description: '如何解读问卷统计数据', icon: <VideoCameraOutlined /> },
    { title: '高级功能介绍', description: '逻辑跳转、配额控制等高级功能', icon: <VideoCameraOutlined /> },
  ];

  const videoTutorials = [
    { title: '创建第一个问卷', duration: '5:30', views: 1234 },
    { title: '使用问卷模板', duration: '3:45', views: 892 },
    { title: '设置问卷逻辑', duration: '8:20', views: 567 },
    { title: '数据分析入门', duration: '10:15', views: 789 },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 16, textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <h1 style={{ color: '#fff', marginBottom: 16 }}>帮助中心</h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 24 }}>有任何问题？我们随时为您提供帮助</p>
        <Input placeholder="搜索帮助文档..." prefix={<SearchOutlined />} style={{ maxWidth: 500, height: 48, fontSize: 16 }} />
      </Card>

      <Row gutter={16}>
        <Col span={16}>
          <Card title={<span><QuestionCircleOutlined /> 常见问题</span>} style={{ marginBottom: 16 }}>
            <Collapse items={faqItems} defaultActiveKey={['1']} />
          </Card>

          <Card title={<span><VideoCameraOutlined /> 视频教程</span>}>
            <List
              dataSource={videoTutorials}
              renderItem={item => (
                <List.Item actions={[<Button type="link">观看</Button>]}>
                  <List.Item.Meta
                    avatar={<div style={{ width: 80, height: 50, background: '#f0f0f0', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><VideoCameraOutlined style={{ fontSize: 24, color: '#999' }} /></div>}
                    title={item.title}
                    description={`时长: ${item.duration} · ${item.views}次观看`}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="快速指南" style={{ marginBottom: 16 }}>
            <List
              dataSource={quickGuides}
              renderItem={item => (
                <List.Item style={{ cursor: 'pointer' }}>
                  <List.Item.Meta
                    avatar={item.icon}
                    title={<span>{item.title} {item.tag && <Tag color="blue">{item.tag}</Tag>}</span>}
                    description={item.description}
                  />
                </List.Item>
              )}
            />
          </Card>

          <Card title={<span><CustomerServiceOutlined /> 联系我们</span>}>
            <p><strong>在线客服：</strong>周一至周五 9:00-18:00</p>
            <p><strong>邮箱：</strong>support@oqs.com</p>
            <p><strong>电话：</strong>400-123-4567</p>
            <Divider />
            <Button type="primary" block icon={<CustomerServiceOutlined />}>在线咨询</Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Help;

