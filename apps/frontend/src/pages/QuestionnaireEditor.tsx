import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Space, Select, Switch, message, Typography, Divider, List, Modal } from 'antd';
import { PlusOutlined, DeleteOutlined, SaveOutlined, SendOutlined } from '@ant-design/icons';
import { questionnaireApi } from '../services/api';
import type { Question, Option } from '../types';

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function QuestionnaireEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (id) loadQuestionnaire(); }, [id]);

  const loadQuestionnaire = async () => {
    try {
      setLoading(true);
      const data = await questionnaireApi.getById(id!);
      form.setFieldsValue({ title: data.title, description: data.description });
      setQuestions(data.metadata?.questions || []);
    } catch (e) { message.error('加载问卷失败'); }
    finally { setLoading(false); }
  };

  const addQuestion = (type: Question['type']) => {
    const newQ: Question = {
      id: `q_${Date.now()}`, type, title: '', required: true,
      options: type !== 'text' ? [{ id: `o_${Date.now()}`, label: '选项1', value: '1' }] : undefined
    };
    setQuestions([...questions, newQ]);
  };

  const updateQuestion = (idx: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    (updated[idx] as any)[field] = value;
    setQuestions(updated);
  };

  const deleteQuestion = (idx: number) => setQuestions(questions.filter((_, i) => i !== idx));

  const addOption = (qIdx: number) => {
    const updated = [...questions];
    const opts = updated[qIdx].options || [];
    opts.push({ id: `o_${Date.now()}`, label: `选项${opts.length + 1}`, value: `${opts.length + 1}` });
    updated[qIdx].options = opts;
    setQuestions(updated);
  };

  const updateOption = (qIdx: number, oIdx: number, label: string) => {
    const updated = [...questions];
    updated[qIdx].options![oIdx].label = label;
    setQuestions(updated);
  };

  const deleteOption = (qIdx: number, oIdx: number) => {
    const updated = [...questions];
    updated[qIdx].options = updated[qIdx].options!.filter((_, i) => i !== oIdx);
    setQuestions(updated);
  };

  const handleSave = async (publish = false) => {
    try {
      const values = await form.validateFields();
      setSaving(true);
      const payload = { ...values, creatorId: 1, metadata: { questions }, status: publish ? 'published' : 'draft' };
      if (id) await questionnaireApi.update(id, payload);
      else await questionnaireApi.create(payload);
      message.success(publish ? '发布成功' : '保存成功');
      navigate('/questionnaires');
    } catch (e) { message.error('保存失败'); }
    finally { setSaving(false); }
  };

  const typeLabels = { single: '单选题', multiple: '多选题', text: '文本题', rating: '评分题' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Title level={3}>{id ? '编辑问卷' : '创建问卷'}</Title>
        <Space>
          <Button icon={<SaveOutlined />} onClick={() => handleSave(false)} loading={saving}>保存草稿</Button>
          <Button type="primary" icon={<SendOutlined />} onClick={() => handleSave(true)} loading={saving}>发布问卷</Button>
        </Space>
      </div>
      <Card loading={loading}>
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="问卷标题" rules={[{ required: true, message: '请输入问卷标题' }]}>
            <Input placeholder="请输入问卷标题" maxLength={100} />
          </Form.Item>
          <Form.Item name="description" label="问卷描述">
            <TextArea placeholder="请输入问卷描述" rows={3} maxLength={500} />
          </Form.Item>
        </Form>
        <Divider>问题列表</Divider>
        <Space style={{ marginBottom: 16 }}>
          <Button icon={<PlusOutlined />} onClick={() => addQuestion('single')}>单选题</Button>
          <Button icon={<PlusOutlined />} onClick={() => addQuestion('multiple')}>多选题</Button>
          <Button icon={<PlusOutlined />} onClick={() => addQuestion('text')}>文本题</Button>
        </Space>
        <List dataSource={questions} renderItem={(q, qIdx) => (
          <Card size="small" style={{ marginBottom: 12 }} extra={
            <Space><Text type="secondary">{typeLabels[q.type]}</Text>
              <Switch checkedChildren="必填" unCheckedChildren="选填" checked={q.required} onChange={v => updateQuestion(qIdx, 'required', v)} />
              <Button danger size="small" icon={<DeleteOutlined />} onClick={() => deleteQuestion(qIdx)} /></Space>}>
            <Input placeholder="请输入问题标题" value={q.title} onChange={e => updateQuestion(qIdx, 'title', e.target.value)} style={{ marginBottom: 8 }} />
            {q.type !== 'text' && (<div>
              {q.options?.map((opt, oIdx) => (
                <Space key={opt.id} style={{ display: 'flex', marginBottom: 4 }}>
                  <Input value={opt.label} onChange={e => updateOption(qIdx, oIdx, e.target.value)} style={{ width: 200 }} />
                  <Button size="small" danger icon={<DeleteOutlined />} onClick={() => deleteOption(qIdx, oIdx)} disabled={q.options!.length <= 1} />
                </Space>))}
              <Button type="dashed" size="small" icon={<PlusOutlined />} onClick={() => addOption(qIdx)}>添加选项</Button>
            </div>)}
          </Card>)} />
      </Card>
    </div>
  );
}

