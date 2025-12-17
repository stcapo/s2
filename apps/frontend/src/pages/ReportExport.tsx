import { useState } from 'react';
import { Card, Table, Button, Select, Radio, Checkbox, Space, message, Progress, Modal, Tag } from 'antd';
import { DownloadOutlined, FileExcelOutlined, FilePdfOutlined, FileWordOutlined, FileImageOutlined } from '@ant-design/icons';

const ReportExport = () => {
  const [exportFormat, setExportFormat] = useState('excel');
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const exportFormats = [
    { value: 'excel', label: 'Excel (.xlsx)', icon: <FileExcelOutlined style={{ color: '#52c41a' }} /> },
    { value: 'pdf', label: 'PDF', icon: <FilePdfOutlined style={{ color: '#ff4d4f' }} /> },
    { value: 'word', label: 'Word (.docx)', icon: <FileWordOutlined style={{ color: '#1890ff' }} /> },
    { value: 'image', label: '图片 (.png)', icon: <FileImageOutlined style={{ color: '#faad14' }} /> },
  ];

  const exportHistory = [
    { id: 1, name: '客户满意度调查_完整报告', format: 'pdf', time: '2024-12-17 10:30:00', size: '2.5 MB', status: 'completed' },
    { id: 2, name: '客户满意度调查_原始数据', format: 'excel', time: '2024-12-17 09:15:00', size: '1.2 MB', status: 'completed' },
    { id: 3, name: '员工敬业度_分析报告', format: 'pdf', time: '2024-12-16 16:45:00', size: '3.8 MB', status: 'completed' },
    { id: 4, name: '市场调研_数据导出', format: 'excel', time: '2024-12-16 14:20:00', size: '856 KB', status: 'completed' },
  ];

  const columns = [
    { title: '文件名', dataIndex: 'name', key: 'name' },
    { title: '格式', dataIndex: 'format', key: 'format', render: (format: string) => {
      const f = exportFormats.find(ef => ef.value === format);
      return <Space>{f?.icon} {format.toUpperCase()}</Space>;
    }},
    { title: '导出时间', dataIndex: 'time', key: 'time' },
    { title: '文件大小', dataIndex: 'size', key: 'size' },
    { title: '状态', dataIndex: 'status', key: 'status', render: () => <Tag color="green">已完成</Tag> },
    { title: '操作', key: 'action', render: () => (
      <Button type="link" icon={<DownloadOutlined />}>下载</Button>
    )},
  ];

  const handleExport = () => {
    setExporting(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setExporting(false);
          message.success('导出成功！');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div>
      <Card title="导出报告" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 32, marginBottom: 24 }}>
          <div>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>选择问卷</div>
            <Select placeholder="选择要导出的问卷" style={{ width: 300 }} options={[
              { value: '1', label: '客户满意度调查' },
              { value: '2', label: '员工敬业度调查' },
              { value: '3', label: '市场调研问卷' },
            ]} />
          </div>
          <div>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>导出格式</div>
            <Radio.Group value={exportFormat} onChange={e => setExportFormat(e.target.value)}>
              {exportFormats.map(f => (
                <Radio.Button key={f.value} value={f.value}>
                  <Space>{f.icon}{f.label}</Space>
                </Radio.Button>
              ))}
            </Radio.Group>
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <div style={{ marginBottom: 8, fontWeight: 500 }}>导出内容</div>
          <Checkbox.Group defaultValue={['summary', 'charts', 'data']}>
            <Space direction="vertical">
              <Checkbox value="summary">概览统计</Checkbox>
              <Checkbox value="charts">图表分析</Checkbox>
              <Checkbox value="data">原始数据</Checkbox>
              <Checkbox value="answers">答题详情</Checkbox>
              <Checkbox value="crossAnalysis">交叉分析</Checkbox>
            </Space>
          </Checkbox.Group>
        </div>

        {exporting && (
          <div style={{ marginBottom: 24 }}>
            <Progress percent={progress} status="active" />
          </div>
        )}

        <Button type="primary" icon={<DownloadOutlined />} size="large" onClick={handleExport} loading={exporting}>
          {exporting ? '正在导出...' : '开始导出'}
        </Button>
      </Card>

      <Card title="导出历史">
        <Table columns={columns} dataSource={exportHistory} rowKey="id" pagination={false} />
      </Card>
    </div>
  );
};

export default ReportExport;

