import { Card, Descriptions, Tag, Divider, Timeline, Button, Space } from 'antd';
import { ArrowLeftOutlined, DownloadOutlined, PrinterOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';

const ResponseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const response = {
    id: id,
    respondent: '张三',
    email: 'zhangsan@example.com',
    phone: '138****8888',
    questionnaire: '客户满意度调查',
    submitTime: '2024-12-17 10:30:00',
    duration: '3分25秒',
    ip: '192.168.1.100',
    device: 'Windows 10 / Chrome 120',
    status: 'valid',
    answers: [
      { question: '您对我们的产品整体满意度如何？', type: 'radio', answer: '非常满意' },
      { question: '您主要通过哪些渠道了解我们的产品？', type: 'checkbox', answer: ['官网', '朋友推荐'] },
      { question: '请为我们的客服服务打分', type: 'rate', answer: 4.5 },
      { question: '您推荐我们产品给朋友的可能性有多大？(0-10)', type: 'slider', answer: 9 },
      { question: '您对我们有什么建议或意见？', type: 'textarea', answer: '产品质量很好，希望能增加更多颜色选择。客服响应也很及时，整体体验不错。' },
    ],
  };

  const renderAnswer = (item: any) => {
    if (Array.isArray(item.answer)) {
      return item.answer.map((a: string) => <Tag key={a}>{a}</Tag>);
    }
    if (item.type === 'rate') {
      return `${item.answer} 分`;
    }
    if (item.type === 'slider') {
      return <Tag color="blue">{item.answer} 分</Tag>;
    }
    return item.answer;
  };

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space>
            <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>返回</Button>
            <h2 style={{ margin: 0 }}>答卷详情 #{id}</h2>
          </Space>
          <Space>
            <Button icon={<PrinterOutlined />}>打印</Button>
            <Button icon={<DownloadOutlined />} type="primary">导出PDF</Button>
          </Space>
        </div>
      </Card>

      <Card title="基本信息" style={{ marginBottom: 16 }}>
        <Descriptions column={3}>
          <Descriptions.Item label="答卷人">{response.respondent}</Descriptions.Item>
          <Descriptions.Item label="邮箱">{response.email}</Descriptions.Item>
          <Descriptions.Item label="手机">{response.phone}</Descriptions.Item>
          <Descriptions.Item label="问卷名称">{response.questionnaire}</Descriptions.Item>
          <Descriptions.Item label="提交时间">{response.submitTime}</Descriptions.Item>
          <Descriptions.Item label="答题用时">{response.duration}</Descriptions.Item>
          <Descriptions.Item label="IP地址">{response.ip}</Descriptions.Item>
          <Descriptions.Item label="设备信息">{response.device}</Descriptions.Item>
          <Descriptions.Item label="状态">
            <Tag color={response.status === 'valid' ? 'green' : 'red'}>
              {response.status === 'valid' ? '有效' : '无效'}
            </Tag>
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title="答题内容">
        <Timeline>
          {response.answers.map((item, index) => (
            <Timeline.Item key={index}>
              <div style={{ marginBottom: 8 }}>
                <Tag color="blue">Q{index + 1}</Tag>
                <span style={{ fontWeight: 500 }}>{item.question}</span>
              </div>
              <div style={{ padding: '8px 16px', background: '#f5f5f5', borderRadius: 4 }}>
                {renderAnswer(item)}
              </div>
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </div>
  );
};

export default ResponseDetail;

