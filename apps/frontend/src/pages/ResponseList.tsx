import { useState } from 'react';
import { Card, Table, Button, Input, DatePicker, Select, Tag, Space, Dropdown, Modal, message } from 'antd';
import { SearchOutlined, DownloadOutlined, DeleteOutlined, EyeOutlined, FilterOutlined, MoreOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { RangePicker } = DatePicker;

const ResponseList = () => {
  const navigate = useNavigate();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const responses = [
    { id: 1, respondent: '张三', questionnaire: '客户满意度调查', submitTime: '2024-12-17 10:30:00', duration: '3分25秒', ip: '192.168.1.100', status: 'valid', score: 85 },
    { id: 2, respondent: '李四', questionnaire: '客户满意度调查', submitTime: '2024-12-17 09:15:00', duration: '5分12秒', ip: '192.168.1.101', status: 'valid', score: 72 },
    { id: 3, respondent: '匿名用户', questionnaire: '员工敬业度调查', submitTime: '2024-12-16 16:45:00', duration: '8分30秒', ip: '192.168.1.102', status: 'valid', score: 90 },
    { id: 4, respondent: '王五', questionnaire: '市场调研问卷', submitTime: '2024-12-16 14:20:00', duration: '2分05秒', ip: '192.168.1.103', status: 'invalid', score: 45 },
    { id: 5, respondent: '赵六', questionnaire: '产品反馈收集', submitTime: '2024-12-16 11:00:00', duration: '4分50秒', ip: '192.168.1.104', status: 'valid', score: 88 },
  ];

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '答卷人', dataIndex: 'respondent', key: 'respondent' },
    { title: '问卷', dataIndex: 'questionnaire', key: 'questionnaire' },
    { title: '提交时间', dataIndex: 'submitTime', key: 'submitTime', sorter: true },
    { title: '答题用时', dataIndex: 'duration', key: 'duration' },
    { title: 'IP地址', dataIndex: 'ip', key: 'ip' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => (
      <Tag color={status === 'valid' ? 'green' : 'red'}>{status === 'valid' ? '有效' : '无效'}</Tag>
    )},
    { title: '得分', dataIndex: 'score', key: 'score', render: (score: number) => (
      <span style={{ color: score >= 80 ? '#52c41a' : score >= 60 ? '#faad14' : '#ff4d4f' }}>{score}</span>
    )},
    { title: '操作', key: 'action', render: (_: any, record: any) => (
      <Space>
        <Button type="link" icon={<EyeOutlined />} onClick={() => navigate(`/responses/${record.id}`)}>查看</Button>
        <Dropdown menu={{ items: [
          { key: 'mark', label: '标记为无效' },
          { key: 'delete', label: '删除', danger: true },
        ]}}>
          <Button type="link" icon={<MoreOutlined />} />
        </Dropdown>
      </Space>
    )},
  ];

  const handleBatchDelete = () => {
    Modal.confirm({
      title: '确认删除',
      content: `确定删除选中的 ${selectedRowKeys.length} 条答卷吗？`,
      onOk: () => {
        message.success('删除成功');
        setSelectedRowKeys([]);
      },
    });
  };

  return (
    <Card title="答卷列表">
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <Space wrap>
          <Input placeholder="搜索答卷人" prefix={<SearchOutlined />} style={{ width: 200 }} />
          <Select placeholder="选择问卷" style={{ width: 200 }} options={[
            { value: 'all', label: '全部问卷' },
            { value: '1', label: '客户满意度调查' },
            { value: '2', label: '员工敬业度调查' },
          ]} />
          <RangePicker placeholder={['开始日期', '结束日期']} />
          <Select placeholder="状态" style={{ width: 100 }} options={[
            { value: 'all', label: '全部' },
            { value: 'valid', label: '有效' },
            { value: 'invalid', label: '无效' },
          ]} />
          <Button icon={<FilterOutlined />}>筛选</Button>
        </Space>
        <Space>
          {selectedRowKeys.length > 0 && (
            <Button danger icon={<DeleteOutlined />} onClick={handleBatchDelete}>
              删除选中 ({selectedRowKeys.length})
            </Button>
          )}
          <Button icon={<DownloadOutlined />} type="primary">导出数据</Button>
        </Space>
      </div>
      <Table
        columns={columns}
        dataSource={responses}
        rowKey="id"
        rowSelection={{
          selectedRowKeys,
          onChange: setSelectedRowKeys,
        }}
        pagination={{ showSizeChanger: true, showQuickJumper: true, showTotal: total => `共 ${total} 条` }}
      />
    </Card>
  );
};

export default ResponseList;

