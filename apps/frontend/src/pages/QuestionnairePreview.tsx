import { useState } from 'react';
import { Card, Radio, Checkbox, Input, Rate, Slider, Button, Progress, message, Space, Tag } from 'antd';
import { LeftOutlined, RightOutlined, MobileOutlined, DesktopOutlined, TabletOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const QuestionnairePreview = () => {
  const { id } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const questionnaire = {
    title: '客户满意度调查',
    description: '感谢您参与我们的满意度调查，您的反馈对我们非常重要。',
    questions: [
      { id: 1, type: 'radio', title: '您对我们的产品整体满意度如何？', options: ['非常满意', '满意', '一般', '不满意', '非常不满意'], required: true },
      { id: 2, type: 'checkbox', title: '您主要通过哪些渠道了解我们的产品？', options: ['官网', '社交媒体', '朋友推荐', '广告', '其他'], required: true },
      { id: 3, type: 'rate', title: '请为我们的客服服务打分', required: true },
      { id: 4, type: 'slider', title: '您推荐我们产品给朋友的可能性有多大？(0-10)', required: true },
      { id: 5, type: 'textarea', title: '您对我们有什么建议或意见？', required: false },
    ],
  };

  const getDeviceWidth = () => {
    switch (deviceMode) {
      case 'mobile': return 375;
      case 'tablet': return 768;
      default: return '100%';
    }
  };

  const renderQuestion = (question: any) => {
    switch (question.type) {
      case 'radio':
        return <Radio.Group style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {question.options.map((opt: string) => <Radio key={opt} value={opt}>{opt}</Radio>)}
        </Radio.Group>;
      case 'checkbox':
        return <Checkbox.Group style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {question.options.map((opt: string) => <Checkbox key={opt} value={opt}>{opt}</Checkbox>)}
        </Checkbox.Group>;
      case 'rate':
        return <Rate allowHalf />;
      case 'slider':
        return <Slider min={0} max={10} marks={{ 0: '0', 5: '5', 10: '10' }} />;
      case 'textarea':
        return <Input.TextArea rows={4} placeholder="请输入您的建议..." />;
      default:
        return null;
    }
  };

  const question = questionnaire.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questionnaire.questions.length) * 100;

  return (
    <div>
      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0 }}>问卷预览</h2>
          <Space>
            <Radio.Group value={deviceMode} onChange={e => setDeviceMode(e.target.value)} buttonStyle="solid">
              <Radio.Button value="desktop"><DesktopOutlined /> 桌面</Radio.Button>
              <Radio.Button value="tablet"><TabletOutlined /> 平板</Radio.Button>
              <Radio.Button value="mobile"><MobileOutlined /> 手机</Radio.Button>
            </Radio.Group>
          </Space>
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: getDeviceWidth(), maxWidth: '100%', border: deviceMode !== 'desktop' ? '8px solid #333' : 'none', borderRadius: deviceMode !== 'desktop' ? 20 : 0, overflow: 'hidden' }}>
          <Card>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <h1>{questionnaire.title}</h1>
              <p style={{ color: '#666' }}>{questionnaire.description}</p>
            </div>

            <Progress percent={progress} showInfo={false} style={{ marginBottom: 24 }} />

            <Card style={{ marginBottom: 24 }}>
              <div style={{ marginBottom: 16 }}>
                <span style={{ marginRight: 8 }}>Q{currentQuestion + 1}</span>
                {question.required && <Tag color="red">必填</Tag>}
              </div>
              <h3>{question.title}</h3>
              <div style={{ marginTop: 16 }}>
                {renderQuestion(question)}
              </div>
            </Card>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button icon={<LeftOutlined />} disabled={currentQuestion === 0} onClick={() => setCurrentQuestion(prev => prev - 1)}>上一题</Button>
              {currentQuestion === questionnaire.questions.length - 1 ? (
                <Button type="primary" onClick={() => message.success('预览完成！')}>提交</Button>
              ) : (
                <Button type="primary" icon={<RightOutlined />} onClick={() => setCurrentQuestion(prev => prev + 1)}>下一题</Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default QuestionnairePreview;

