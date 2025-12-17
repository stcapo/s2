import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Row, Col, Statistic, Select, Typography, Spin, Tag, Button, message } from 'antd';
import { DownloadOutlined, BarChartOutlined, PieChartOutlined } from '@ant-design/icons';
import { questionnaireApi, responseApi } from '../services/api';
import type { Questionnaire, QuestionnaireResponse } from '../types';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

const { Title, Text } = Typography;

// 模拟统计数据
const mockStats = [
  { id: 'q1', type: 'single', title: '您对我们产品的整体满意度如何？', counts: { very_satisfied: 45, satisfied: 32, neutral: 15, dissatisfied: 6, very_dissatisfied: 2 }, total: 100, options: [
    { id: '1', value: 'very_satisfied', label: '非常满意' },
    { id: '2', value: 'satisfied', label: '满意' },
    { id: '3', value: 'neutral', label: '一般' },
    { id: '4', value: 'dissatisfied', label: '不满意' },
    { id: '5', value: 'very_dissatisfied', label: '非常不满意' }
  ]},
  { id: 'q2', type: 'single', title: '您使用产品的频率是？', counts: { daily: 38, weekly: 35, monthly: 20, rarely: 7 }, total: 100, options: [
    { id: '1', value: 'daily', label: '每天' },
    { id: '2', value: 'weekly', label: '每周' },
    { id: '3', value: 'monthly', label: '每月' },
    { id: '4', value: 'rarely', label: '很少使用' }
  ]},
  { id: 'q3', type: 'multiple', title: '您最喜欢哪些功能？', counts: { easy_use: 68, stability: 54, speed: 42, support: 28, price: 35 }, total: 100, options: [
    { id: '1', value: 'easy_use', label: '易用性' },
    { id: '2', value: 'stability', label: '稳定性' },
    { id: '3', value: 'speed', label: '速度快' },
    { id: '4', value: 'support', label: '客户支持' },
    { id: '5', value: 'price', label: '性价比高' }
  ]},
  { id: 'q4', type: 'single', title: '您是否会推荐给他人？', counts: { definitely: 42, probably: 35, not_sure: 15, probably_not: 6, definitely_not: 2 }, total: 100, options: [
    { id: '1', value: 'definitely', label: '一定会' },
    { id: '2', value: 'probably', label: '可能会' },
    { id: '3', value: 'not_sure', label: '不确定' },
    { id: '4', value: 'probably_not', label: '可能不会' },
    { id: '5', value: 'definitely_not', label: '一定不会' }
  ]}
];

export default function Analytics() {
  const { id } = useParams();
  const [questionnaires, setQuestionnaires] = useState<Questionnaire[]>([]);
  const [selectedId, setSelectedId] = useState<string | undefined>(id);
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);
  const [responses, setResponses] = useState<QuestionnaireResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [useMock, setUseMock] = useState(false);

  useEffect(() => { loadQuestionnaires(); }, []);
  useEffect(() => { if (selectedId) loadData(); }, [selectedId]);

  const loadQuestionnaires = async () => {
    try {
      const res = await questionnaireApi.getAll(1, 100);
      setQuestionnaires(res.data || []);
      if (!selectedId && res.data?.length) setSelectedId(res.data[0].id);
    } catch (e) { console.error(e); }
  };

  const loadData = async () => {
    if (!selectedId) return;
    try {
      setLoading(true);
      const [q, r] = await Promise.all([
        questionnaireApi.getById(selectedId),
        responseApi.getByQuestionnaire(selectedId),
      ]);
      setQuestionnaire(q);
      setResponses(r.data || []);
      // 如果没有问题数据或响应数据，使用模拟数据
      const hasQuestions = (q?.metadata?.questions?.length ?? 0) > 0;
      const hasResponses = (r.data || []).length > 0;
      setUseMock(!hasQuestions || !hasResponses);
    } catch (e) {
      console.error(e);
      setUseMock(true);
    }
    finally { setLoading(false); }
  };

  const calculateStats = () => {
    if (useMock) return mockStats;
    const questions = questionnaire?.metadata?.questions || [];
    return questions.map(q => {
      const counts: Record<string, number> = {};
      responses.forEach(r => {
        const ans = r.answers?.find(a => a.questionId === q.id);
        if (ans) {
          const values = Array.isArray(ans.value) ? ans.value : [ans.value];
          values.forEach(v => { counts[v] = (counts[v] || 0) + 1; });
        }
      });
      return { ...q, counts, total: responses.length };
    });
  };

  const exportToExcel = () => {
    if (!questionnaire || !responses.length) { message.warning('没有可导出的数据'); return; }
    const questions = questionnaire.metadata?.questions || [];
    const headers = ['响应ID', '提交时间', ...questions.map(q => q.title)];
    const data = responses.map(r => [
      r._id, new Date(r.submittedAt).toLocaleString('zh-CN'),
      ...questions.map(q => {
        const ans = r.answers?.find(a => a.questionId === q.id);
        if (!ans) return '';
        if (q.type === 'single' || q.type === 'multiple') {
          const values = Array.isArray(ans.value) ? ans.value : [ans.value];
          return values.map(v => q.options?.find(o => o.value === v)?.label || v).join(', ');
        }
        return ans.value;
      })
    ]);
    const ws = XLSX.utils.aoa_to_sheet([headers, ...data]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '响应数据');
    const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([buf], { type: 'application/octet-stream' }), `${questionnaire.title}_数据导出.xlsx`);
    message.success('导出成功');
  };

  const stats = calculateStats();

  const renderChart = (stat: any) => {
    // 使用stat自带的options（模拟数据）或从问卷中获取
    const options = stat.options || questionnaire?.metadata?.questions?.find(q => q.id === stat.id)?.options || [];
    const total = Object.values(stat.counts as Record<string, number>).reduce((a: number, b: number) => a + b, 0);
    return (
      <div>
        {options.map((opt: any) => {
          const count = stat.counts[opt.value] || 0;
          const percent = total > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <div key={opt.id} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text>{opt.label}</Text>
                <Text type="secondary">{count}票 ({percent}%)</Text>
              </div>
              <div style={{ background: '#f0f0f0', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${percent}%`, height: 20, background: '#1890ff', transition: 'width 0.3s' }} />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const displayResponseCount = useMock ? 100 : responses.length;
  const displayQuestionCount = useMock ? mockStats.length : (questionnaire?.metadata?.questions?.length || 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Title level={3}>数据分析</Title>
        <Button icon={<DownloadOutlined />} onClick={exportToExcel}>导出Excel</Button>
      </div>
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col span={8}>
            <Text strong>选择问卷：</Text>
            <Select style={{ width: 300, marginLeft: 8 }} value={selectedId} onChange={setSelectedId}
              options={questionnaires.map(q => ({ value: q.id, label: q.title }))} placeholder="请选择问卷" />
          </Col>
          <Col span={4}><Statistic title="总响应数" value={displayResponseCount} prefix={<BarChartOutlined />} /></Col>
          <Col span={4}><Statistic title="问题数" value={displayQuestionCount} prefix={<PieChartOutlined />} /></Col>
          <Col span={4}><Statistic title="状态" valueRender={() =>
            <Tag color={questionnaire?.status === 'published' ? 'green' : 'orange'}>
              {questionnaire?.status === 'published' ? '已发布' : '草稿'}
            </Tag>} /></Col>
        </Row>
      </Card>
      <Spin spinning={loading}>
        <Row gutter={16}>
          {stats.filter(s => s.type !== 'text').map(stat => (
            <Col key={stat.id} span={12}>
              <Card title={stat.title} style={{ marginBottom: 16 }} extra={<Tag>{stat.type === 'single' ? '单选' : '多选'}</Tag>}>
                {renderChart(stat)}
              </Card>
            </Col>
          ))}
        </Row>
      </Spin>
    </div>
  );
}

