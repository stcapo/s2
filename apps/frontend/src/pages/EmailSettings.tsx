import { useState } from 'react';
import { Card, Form, Input, Switch, Button, Select, InputNumber, Table, Tag, Space, Modal, message } from 'antd';
import { SaveOutlined, SendOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const EmailSettings = () => {
  const [loading, setLoading] = useState(false);
  const [testLoading, setTestLoading] = useState(false);
  const [templateModal, setTemplateModal] = useState(false);

  const emailTemplates = [
    { id: 1, name: '问卷邀请', subject: '邀请您参与问卷调查', status: 'active' },
    { id: 2, name: '提交确认', subject: '感谢您完成问卷', status: 'active' },
    { id: 3, name: '密码重置', subject: '密码重置验证码', status: 'active' },
    { id: 4, name: '账户激活', subject: '激活您的账户', status: 'inactive' },
  ];

  const columns = [
    { title: '模板名称', dataIndex: 'name', key: 'name' },
    { title: '邮件主题', dataIndex: 'subject', key: 'subject' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => (
      <Tag color={status === 'active' ? 'green' : 'default'}>{status === 'active' ? '启用' : '禁用'}</Tag>
    )},
    { title: '操作', key: 'action', render: () => (
      <Space>
        <Button type="link" icon={<EditOutlined />}>编辑</Button>
        <Button type="link" icon={<SendOutlined />}>测试发送</Button>
        <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
      </Space>
    )},
  ];

  const onSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('邮件设置保存成功！');
    }, 1000);
  };

  const onTestEmail = () => {
    setTestLoading(true);
    setTimeout(() => {
      setTestLoading(false);
      message.success('测试邮件发送成功！');
    }, 2000);
  };

  return (
    <div>
      <Card title="SMTP服务器配置" style={{ marginBottom: 16 }}>
        <Form layout="vertical" style={{ maxWidth: 600 }}>
          <Form.Item name="smtpHost" label="SMTP服务器" rules={[{ required: true }]}>
            <Input placeholder="smtp.example.com" />
          </Form.Item>
          <Form.Item name="smtpPort" label="端口" rules={[{ required: true }]}>
            <InputNumber placeholder="465" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="encryption" label="加密方式">
            <Select defaultValue="ssl" options={[
              { value: 'none', label: '无' },
              { value: 'ssl', label: 'SSL' },
              { value: 'tls', label: 'TLS' },
            ]} />
          </Form.Item>
          <Form.Item name="smtpUser" label="用户名" rules={[{ required: true }]}>
            <Input placeholder="your-email@example.com" />
          </Form.Item>
          <Form.Item name="smtpPassword" label="密码" rules={[{ required: true }]}>
            <Input.Password placeholder="邮箱密码或授权码" />
          </Form.Item>
          <Form.Item name="senderName" label="发件人名称">
            <Input placeholder="OQS问卷系统" />
          </Form.Item>
          <Form.Item name="senderEmail" label="发件人邮箱">
            <Input placeholder="noreply@example.com" />
          </Form.Item>
          <Form.Item label="启用邮件服务">
            <Switch defaultChecked />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={onSave}>保存配置</Button>
              <Button icon={<SendOutlined />} loading={testLoading} onClick={onTestEmail}>发送测试邮件</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card title="邮件模板" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setTemplateModal(true)}>新增模板</Button>}>
        <Table columns={columns} dataSource={emailTemplates} rowKey="id" pagination={false} />
      </Card>

      <Modal title="编辑邮件模板" open={templateModal} onCancel={() => setTemplateModal(false)} onOk={() => { message.success('保存成功'); setTemplateModal(false); }} width={700}>
        <Form layout="vertical">
          <Form.Item name="name" label="模板名称" rules={[{ required: true }]}>
            <Input placeholder="请输入模板名称" />
          </Form.Item>
          <Form.Item name="subject" label="邮件主题" rules={[{ required: true }]}>
            <Input placeholder="请输入邮件主题" />
          </Form.Item>
          <Form.Item name="content" label="邮件内容" rules={[{ required: true }]}>
            <Input.TextArea rows={10} placeholder="支持变量：{{username}}, {{questionnaire_title}}, {{link}}" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default EmailSettings;

