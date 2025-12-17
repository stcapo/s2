import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Radio, Checkbox, Rate, message, Typography, Space, Result } from 'antd';
import { SendOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { questionnaireApi, responseApi } from '../services/api';
import type { Questionnaire, Question } from '../types';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

export default function QuestionnaireFill() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => { if (id) loadQuestionnaire(); }, [id]);

  const loadQuestionnaire = async () => {
    try {
      setLoading(true);
      const data = await questionnaireApi.getById(id!);
      setQuestionnaire(data);
    } catch (e) { message.error('加载问卷失败'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      const answers = Object.entries(values).map(([questionId, value]) => ({ questionId, value: value as string | string[] }));
      await responseApi.submit({
        questionnaireId: id,
        respondentId: `user_${Date.now()}`,
        answers,
      });
      setSubmitted(true);
      message.success('提交成功');
    } catch (e: any) {
      if (e.errorFields) message.error('请完成所有必填项');
      else message.error('提交失败');
    } finally { setSubmitting(false); }
  };

  const renderQuestion = (q: Question, idx: number) => {
    const rules = q.required ? [{ required: true, message: '此项为必填项' }] : [];
    return (
      <Card key={q.id} size="small" style={{ marginBottom: 16 }}>
        <div style={{ marginBottom: 8 }}>
          <Text strong>{idx + 1}. {q.title}</Text>
          {q.required && <Text type="danger"> *</Text>}
        </div>
        <Form.Item name={q.id} rules={rules} style={{ marginBottom: 0 }}>
          {q.type === 'single' && (
            <Radio.Group>
              <Space direction="vertical">
                {q.options?.map(opt => <Radio key={opt.id} value={opt.value}>{opt.label}</Radio>)}
              </Space>
            </Radio.Group>
          )}
          {q.type === 'multiple' && (
            <Checkbox.Group>
              <Space direction="vertical">
                {q.options?.map(opt => <Checkbox key={opt.id} value={opt.value}>{opt.label}</Checkbox>)}
              </Space>
            </Checkbox.Group>
          )}
          {q.type === 'text' && <TextArea rows={3} placeholder="请输入您的回答" />}
          {q.type === 'rating' && <Rate />}
        </Form.Item>
      </Card>
    );
  };

  if (submitted) {
    return (
      <Result status="success" title="提交成功" subTitle="感谢您的参与！您的回答已成功提交。"
        extra={[<Button key="back" onClick={() => navigate('/questionnaires')}>返回问卷列表</Button>]} />
    );
  }

  if (!questionnaire && !loading) {
    return <Result status="404" title="问卷不存在" subTitle="您访问的问卷不存在或已被删除"
      extra={<Button onClick={() => navigate('/questionnaires')}>返回</Button>} />;
  }

  const questions = questionnaire?.metadata?.questions || [];

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/questionnaires')} style={{ marginBottom: 16 }}>
        返回列表
      </Button>
      <Card loading={loading}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={3}>{questionnaire?.title}</Title>
          <Paragraph type="secondary">{questionnaire?.description}</Paragraph>
        </div>
        <Form form={form} layout="vertical">
          {questions.map((q, idx) => renderQuestion(q, idx))}
          {questions.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Button type="primary" size="large" icon={<SendOutlined />} onClick={handleSubmit} loading={submitting}>
                提交问卷
              </Button>
            </div>
          )}
          {questions.length === 0 && !loading && (
            <Result status="info" title="暂无问题" subTitle="此问卷尚未添加问题" />
          )}
        </Form>
      </Card>
    </div>
  );
}

