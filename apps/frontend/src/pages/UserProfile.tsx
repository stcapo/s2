import { useState } from 'react';
import { Card, Form, Input, Button, Avatar, Upload, Tabs, Descriptions, Tag, message, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, UploadOutlined, SafetyOutlined, BellOutlined } from '@ant-design/icons';

const UserProfile = () => {
  const [loading, setLoading] = useState(false);

  const userInfo = {
    username: 'admin',
    email: 'admin@example.com',
    phone: '138****8888',
    role: '系统管理员',
    department: '技术部',
    createTime: '2024-01-01',
    lastLogin: '2024-12-17 10:30:00',
  };

  const onFinish = (values: any) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('个人信息更新成功！');
    }, 1000);
  };

  const items = [
    {
      key: 'basic',
      label: '基本信息',
      children: (
        <Form layout="vertical" onFinish={onFinish} initialValues={userInfo}>
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item name="username" label="用户名" rules={[{ required: true }]}>
                <Input prefix={<UserOutlined />} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email' }]}>
                <Input prefix={<MailOutlined />} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="phone" label="手机号">
                <Input prefix={<PhoneOutlined />} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="department" label="部门">
                <Input disabled />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>保存修改</Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'security',
      label: '安全设置',
      icon: <SafetyOutlined />,
      children: (
        <Form layout="vertical">
          <Form.Item label="当前密码" name="currentPassword" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item label="新密码" name="newPassword" rules={[{ required: true, min: 6 }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item label="确认新密码" name="confirmPassword" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item>
            <Button type="primary">修改密码</Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'notification',
      label: '通知设置',
      icon: <BellOutlined />,
      children: (
        <Descriptions column={1} bordered>
          <Descriptions.Item label="邮件通知">已开启 <Button type="link" size="small">修改</Button></Descriptions.Item>
          <Descriptions.Item label="短信通知">已关闭 <Button type="link" size="small">修改</Button></Descriptions.Item>
          <Descriptions.Item label="系统通知">已开启 <Button type="link" size="small">修改</Button></Descriptions.Item>
        </Descriptions>
      ),
    },
  ];

  return (
    <div>
      <Card style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Avatar size={80} icon={<UserOutlined />} />
          <div>
            <h2 style={{ margin: 0 }}>{userInfo.username}</h2>
            <Tag color="blue">{userInfo.role}</Tag>
            <p style={{ margin: '8px 0 0', color: '#666' }}>上次登录: {userInfo.lastLogin}</p>
          </div>
          <Upload showUploadList={false}>
            <Button icon={<UploadOutlined />}>更换头像</Button>
          </Upload>
        </div>
      </Card>
      <Card>
        <Tabs items={items} />
      </Card>
    </div>
  );
};

export default UserProfile;

