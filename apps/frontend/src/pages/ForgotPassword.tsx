import { useState } from 'react';
import { Form, Input, Button, Card, Steps, message, Result } from 'antd';
import { MailOutlined, SafetyOutlined, LockOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(false);

  const onSendCode = (values: { email: string }) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('验证码已发送到您的邮箱');
      setCurrent(1);
    }, 1000);
  };

  const onVerifyCode = (values: { code: string }) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCurrent(2);
    }, 1000);
  };

  const onResetPassword = (values: { password: string }) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCurrent(3);
    }, 1000);
  };

  const steps = [
    { title: '验证邮箱', icon: <MailOutlined /> },
    { title: '输入验证码', icon: <SafetyOutlined /> },
    { title: '重置密码', icon: <LockOutlined /> },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Card style={{ width: 450, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ color: '#1890ff', marginBottom: 8 }}>找回密码</h1>
        </div>
        <Steps current={current} items={steps} style={{ marginBottom: 24 }} size="small" />
        
        {current === 0 && (
          <Form onFinish={onSendCode} size="large">
            <Form.Item name="email" rules={[{ required: true, type: 'email', message: '请输入有效邮箱!' }]}>
              <Input prefix={<MailOutlined />} placeholder="请输入注册邮箱" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>发送验证码</Button>
            </Form.Item>
          </Form>
        )}
        
        {current === 1 && (
          <Form onFinish={onVerifyCode} size="large">
            <Form.Item name="code" rules={[{ required: true, len: 6, message: '请输入6位验证码!' }]}>
              <Input prefix={<SafetyOutlined />} placeholder="请输入6位验证码" maxLength={6} />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>验证</Button>
            </Form.Item>
          </Form>
        )}
        
        {current === 2 && (
          <Form onFinish={onResetPassword} size="large">
            <Form.Item name="password" rules={[{ required: true, min: 6, message: '密码至少6位!' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="新密码" />
            </Form.Item>
            <Form.Item name="confirmPassword" dependencies={['password']} rules={[{ required: true, message: '请确认密码!' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="确认新密码" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>重置密码</Button>
            </Form.Item>
          </Form>
        )}
        
        {current === 3 && (
          <Result status="success" title="密码重置成功!" subTitle="请使用新密码登录" extra={<Link to="/login"><Button type="primary">去登录</Button></Link>} />
        )}
        
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <Link to="/login">返回登录</Link>
        </div>
      </Card>
    </div>
  );
};

export default ForgotPassword;

