import { useState } from 'react';
import { Card, Row, Col, Button, Checkbox, Select, Input, Divider, Space, message, Collapse } from 'antd';
import { PlusOutlined, SaveOutlined, EyeOutlined, DragOutlined, DeleteOutlined, BarChartOutlined, PieChartOutlined, LineChartOutlined, TableOutlined } from '@ant-design/icons';

const ReportBuilder = () => {
  const [reportName, setReportName] = useState('');
  const [selectedCharts, setSelectedCharts] = useState<string[]>(['summary', 'q1_bar']);

  const questionnaires = [
    { value: '1', label: '客户满意度调查' },
    { value: '2', label: '员工敬业度调查' },
    { value: '3', label: '市场调研问卷' },
  ];

  const availableCharts = [
    { id: 'summary', name: '概览统计', type: 'summary', icon: <TableOutlined /> },
    { id: 'q1_bar', name: 'Q1 - 满意度分布', type: 'bar', icon: <BarChartOutlined /> },
    { id: 'q1_pie', name: 'Q1 - 满意度占比', type: 'pie', icon: <PieChartOutlined /> },
    { id: 'q2_bar', name: 'Q2 - 渠道来源', type: 'bar', icon: <BarChartOutlined /> },
    { id: 'q3_line', name: 'Q3 - 评分趋势', type: 'line', icon: <LineChartOutlined /> },
    { id: 'q4_bar', name: 'Q4 - NPS分布', type: 'bar', icon: <BarChartOutlined /> },
    { id: 'cross_table', name: '交叉分析表', type: 'table', icon: <TableOutlined /> },
    { id: 'trend', name: '回收趋势', type: 'line', icon: <LineChartOutlined /> },
  ];

  const toggleChart = (chartId: string) => {
    setSelectedCharts(prev => 
      prev.includes(chartId) ? prev.filter(id => id !== chartId) : [...prev, chartId]
    );
  };

  const saveReport = () => {
    if (!reportName) {
      message.warning('请输入报告名称');
      return;
    }
    message.success('报告保存成功！');
  };

  const items = [
    {
      key: 'basic',
      label: '基础图表',
      children: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {availableCharts.slice(0, 4).map(chart => (
            <div key={chart.id} style={{ display: 'flex', alignItems: 'center', padding: '8px 12px', background: selectedCharts.includes(chart.id) ? '#e6f7ff' : '#fafafa', borderRadius: 4, cursor: 'pointer' }} onClick={() => toggleChart(chart.id)}>
              <Checkbox checked={selectedCharts.includes(chart.id)} />
              <span style={{ marginLeft: 8 }}>{chart.icon}</span>
              <span style={{ marginLeft: 8 }}>{chart.name}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      key: 'advanced',
      label: '高级图表',
      children: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {availableCharts.slice(4).map(chart => (
            <div key={chart.id} style={{ display: 'flex', alignItems: 'center', padding: '8px 12px', background: selectedCharts.includes(chart.id) ? '#e6f7ff' : '#fafafa', borderRadius: 4, cursor: 'pointer' }} onClick={() => toggleChart(chart.id)}>
              <Checkbox checked={selectedCharts.includes(chart.id)} />
              <span style={{ marginLeft: 8 }}>{chart.icon}</span>
              <span style={{ marginLeft: 8 }}>{chart.name}</span>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <Row gutter={16}>
      <Col span={6}>
        <Card title="报告配置" size="small">
          <div style={{ marginBottom: 16 }}>
            <div style={{ marginBottom: 8 }}>报告名称</div>
            <Input placeholder="请输入报告名称" value={reportName} onChange={e => setReportName(e.target.value)} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ marginBottom: 8 }}>选择问卷</div>
            <Select placeholder="选择问卷" style={{ width: '100%' }} options={questionnaires} />
          </div>
          <Divider style={{ margin: '12px 0' }} />
          <div style={{ marginBottom: 8, fontWeight: 500 }}>可用图表</div>
          <Collapse items={items} defaultActiveKey={['basic']} size="small" />
        </Card>
      </Col>
      <Col span={18}>
        <Card title="报告预览" extra={
          <Space>
            <Button icon={<EyeOutlined />}>预览</Button>
            <Button icon={<SaveOutlined />} type="primary" onClick={saveReport}>保存报告</Button>
          </Space>
        }>
          <div style={{ minHeight: 500, background: '#fafafa', padding: 24, borderRadius: 8 }}>
            {selectedCharts.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#999', paddingTop: 100 }}>
                <p>从左侧选择图表添加到报告</p>
              </div>
            ) : (
              <Row gutter={[16, 16]}>
                {selectedCharts.map(chartId => {
                  const chart = availableCharts.find(c => c.id === chartId);
                  return chart ? (
                    <Col span={12} key={chartId}>
                      <Card size="small" title={<span>{chart.icon} {chart.name}</span>} extra={
                        <Space>
                          <DragOutlined style={{ cursor: 'move' }} />
                          <DeleteOutlined style={{ color: '#ff4d4f', cursor: 'pointer' }} onClick={() => toggleChart(chartId)} />
                        </Space>
                      }>
                        <div style={{ height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5', borderRadius: 4 }}>
                          {chart.icon} 图表占位
                        </div>
                      </Card>
                    </Col>
                  ) : null;
                })}
              </Row>
            )}
          </div>
        </Card>
      </Col>
    </Row>
  );
};

export default ReportBuilder;

