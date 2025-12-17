import { useState } from 'react';
import { Card, Upload, Button, Steps, Table, Tag, Alert, message, Space, Result } from 'antd';
import { UploadOutlined, FileExcelOutlined, FileTextOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Dragger } = Upload;

const QuestionnaireImport = () => {
  const [current, setCurrent] = useState(0);
  const [fileList, setFileList] = useState<any[]>([]);

  const previewData = [
    { key: 1, title: '您对我们的产品整体满意度如何？', type: '单选题', options: '非常满意, 满意, 一般, 不满意', status: 'success' },
    { key: 2, title: '您主要通过哪些渠道了解我们的产品？', type: '多选题', options: '官网, 社交媒体, 朋友推荐, 广告', status: 'success' },
    { key: 3, title: '请为我们的客服服务打分', type: '评分题', options: '1-5分', status: 'success' },
    { key: 4, title: '您对我们有什么建议？', type: '文本题', options: '-', status: 'success' },
    { key: 5, title: '您的联系方式', type: '未知类型', options: '-', status: 'error' },
  ];

  const columns = [
    { title: '序号', dataIndex: 'key', width: 60 },
    { title: '题目标题', dataIndex: 'title' },
    { title: '题型', dataIndex: 'type', render: (type: string, record: any) => (
      <Tag color={record.status === 'success' ? 'blue' : 'red'}>{type}</Tag>
    )},
    { title: '选项', dataIndex: 'options', ellipsis: true },
    { title: '状态', dataIndex: 'status', render: (status: string) => (
      <Tag color={status === 'success' ? 'green' : 'red'}>{status === 'success' ? '正常' : '需修正'}</Tag>
    )},
  ];

  const steps = [
    { title: '上传文件' },
    { title: '预览确认' },
    { title: '导入完成' },
  ];

  const handleUpload = (info: any) => {
    setFileList(info.fileList);
    if (info.file.status === 'done') {
      message.success('文件上传成功');
      setCurrent(1);
    }
  };

  const handleImport = () => {
    message.loading('正在导入...', 1.5).then(() => {
      setCurrent(2);
      message.success('导入成功！');
    });
  };

  return (
    <Card title="导入问卷">
      <Steps current={current} items={steps} style={{ marginBottom: 32 }} />

      {current === 0 && (
        <div>
          <Alert message="支持导入 Excel (.xlsx) 或 CSV 格式文件" type="info" showIcon style={{ marginBottom: 24 }} />
          <Dragger
            accept=".xlsx,.xls,.csv"
            fileList={fileList}
            onChange={handleUpload}
            beforeUpload={() => false}
            style={{ padding: 40 }}
          >
            <p className="ant-upload-drag-icon">
              <Space size="large">
                <FileExcelOutlined style={{ fontSize: 48, color: '#52c41a' }} />
                <FileTextOutlined style={{ fontSize: 48, color: '#1890ff' }} />
              </Space>
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">支持 Excel (.xlsx/.xls) 和 CSV 格式</p>
          </Dragger>
          <div style={{ marginTop: 24 }}>
            <Button type="link">下载导入模板</Button>
          </div>
        </div>
      )}

      {current === 1 && (
        <div>
          <Alert message="请检查以下题目信息，确认无误后点击导入" type="warning" showIcon style={{ marginBottom: 16 }} />
          <Table columns={columns} dataSource={previewData} pagination={false} style={{ marginBottom: 24 }} />
          <Alert message="发现1个问题需要修正" type="error" showIcon style={{ marginBottom: 16 }} />
          <Space>
            <Button onClick={() => setCurrent(0)}>返回上传</Button>
            <Button type="primary" onClick={handleImport}>确认导入</Button>
          </Space>
        </div>
      )}

      {current === 2 && (
        <Result
          status="success"
          title="问卷导入成功！"
          subTitle="共导入 4 道题目，1 道题目因格式问题被跳过"
          extra={[
            <Button type="primary" key="edit" onClick={() => message.info('跳转到编辑器')}>编辑问卷</Button>,
            <Button key="continue" onClick={() => setCurrent(0)}>继续导入</Button>,
          ]}
        />
      )}
    </Card>
  );
};

export default QuestionnaireImport;

