import { Card, Form, Switch, Select, Button, Divider, Table, Tag, Space, message } from 'antd';
import { SaveOutlined, BellOutlined, MailOutlined, MessageOutlined, MobileOutlined } from '@ant-design/icons';
import { useState } from 'react';

const NotificationSettings = () => {
  const [loading, setLoading] = useState(false);

  const notificationTypes = [
    { key: 'new_response', name: '新答卷提交', description: '当收到新的问卷回复时', email: true, sms: false, push: true },
    { key: 'quota_reached', name: '配额达成', description: '当问卷回收数量达到设定值时', email: true, sms: true, push: true },
    { key: 'questionnaire_end', name: '问卷截止', description: '当问卷到达截止时间时', email: true, sms: false, push: true },
    { key: 'system_alert', name: '系统告警', description: '系统异常或重要通知', email: true, sms: true, push: true },
    { key: 'login_alert', name: '登录提醒', description: '账户在新设备登录时', email: true, sms: true, push: false },
    { key: 'report_ready', name: '报告生成', description: '当导出报告准备就绪时', email: true, sms: false, push: true },
  ];

  const columns = [
    { title: '通知类型', dataIndex: 'name', key: 'name', render: (text: string, record: any) => (
      <div>
        <div style={{ fontWeight: 500 }}>{text}</div>
        <div style={{ fontSize: 12, color: '#999' }}>{record.description}</div>
      </div>
    )},
    { title: <span><MailOutlined /> 邮件</span>, dataIndex: 'email', key: 'email', render: (checked: boolean) => <Switch defaultChecked={checked} size="small" /> },
    { title: <span><MobileOutlined /> 短信</span>, dataIndex: 'sms', key: 'sms', render: (checked: boolean) => <Switch defaultChecked={checked} size="small" /> },
    { title: <span><BellOutlined /> 站内推送</span>, dataIndex: 'push', key: 'push', render: (checked: boolean) => <Switch defaultChecked={checked} size="small" /> },
  ];

  const onSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('通知设置保存成功！');
    }, 1000);
  };

  return (
    <div>
      <Card title="通知渠道配置" style={{ marginBottom: 16 }}>
        <Form layout="vertical" style={{ maxWidth: 600 }}>
          <Form.Item label="邮件通知">
            <Space>
              <Switch defaultChecked />
              <span style={{ color: '#52c41a' }}>已配置</span>
              <Button type="link" size="small">去配置</Button>
            </Space>
          </Form.Item>
          <Form.Item label="短信通知">
            <Space>
              <Switch />
              <span style={{ color: '#999' }}>未配置</span>
              <Button type="link" size="small">去配置</Button>
            </Space>
          </Form.Item>
          <Form.Item label="站内推送">
            <Space>
              <Switch defaultChecked />
              <span style={{ color: '#52c41a' }}>已启用</span>
            </Space>
          </Form.Item>
          <Form.Item label="微信通知">
            <Space>
              <Switch />
              <span style={{ color: '#999' }}>未绑定</span>
              <Button type="link" size="small">绑定微信</Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>

      <Card title="通知规则配置" extra={<Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={onSave}>保存设置</Button>}>
        <Table columns={columns} dataSource={notificationTypes} rowKey="key" pagination={false} />
      </Card>

      <Card title="免打扰设置" style={{ marginTop: 16 }}>
        <Form layout="vertical" style={{ maxWidth: 600 }}>
          <Form.Item label="开启免打扰模式">
            <Switch />
          </Form.Item>
          <Form.Item label="免打扰时段">
            <Select mode="multiple" placeholder="选择免打扰时段" style={{ width: '100%' }} options={[
              { value: '22-8', label: '22:00 - 08:00 (夜间)' },
              { value: '12-14', label: '12:00 - 14:00 (午休)' },
              { value: 'weekend', label: '周末全天' },
            ]} />
          </Form.Item>
          <Form.Item label="紧急通知仍然发送">
            <Switch defaultChecked />
            <span style={{ marginLeft: 8, color: '#999' }}>即使在免打扰时段，系统告警等紧急通知仍会发送</span>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default NotificationSettings;

