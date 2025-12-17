import { useState } from 'react';
import { Card, Tabs, Form, Input, Switch, Button, Upload, Select, InputNumber, Divider, message, ColorPicker } from 'antd';
import { UploadOutlined, SaveOutlined } from '@ant-design/icons';

const SystemSettings = () => {
  const [loading, setLoading] = useState(false);

  const onSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('设置保存成功！');
    }, 1000);
  };

  const items = [
    {
      key: 'basic',
      label: '基础设置',
      children: (
        <Form layout="vertical" initialValues={{ siteName: 'OQS问卷系统', logo: '', language: 'zh-CN' }}>
          <Form.Item name="siteName" label="系统名称">
            <Input placeholder="请输入系统名称" />
          </Form.Item>
          <Form.Item name="logo" label="系统Logo">
            <Upload listType="picture" maxCount={1}>
              <Button icon={<UploadOutlined />}>上传Logo</Button>
            </Upload>
          </Form.Item>
          <Form.Item name="language" label="默认语言">
            <Select options={[
              { value: 'zh-CN', label: '简体中文' },
              { value: 'en-US', label: 'English' },
            ]} />
          </Form.Item>
          <Form.Item name="themeColor" label="主题颜色">
            <ColorPicker defaultValue="#1890ff" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={onSave}>保存设置</Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'questionnaire',
      label: '问卷设置',
      children: (
        <Form layout="vertical">
          <Form.Item name="maxQuestions" label="单问卷最大题目数">
            <InputNumber min={1} max={500} defaultValue={100} style={{ width: 200 }} />
          </Form.Item>
          <Form.Item name="maxResponses" label="单问卷最大回收数">
            <InputNumber min={1} max={100000} defaultValue={10000} style={{ width: 200 }} />
          </Form.Item>
          <Form.Item label="允许匿名填写">
            <Switch defaultChecked />
          </Form.Item>
          <Form.Item label="启用验证码">
            <Switch defaultChecked />
          </Form.Item>
          <Form.Item label="自动保存草稿">
            <Switch defaultChecked />
          </Form.Item>
          <Form.Item>
            <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={onSave}>保存设置</Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'storage',
      label: '存储设置',
      children: (
        <Form layout="vertical">
          <Form.Item name="storageType" label="存储方式">
            <Select defaultValue="local" options={[
              { value: 'local', label: '本地存储' },
              { value: 'oss', label: '阿里云OSS' },
              { value: 's3', label: 'AWS S3' },
              { value: 'cos', label: '腾讯云COS' },
            ]} style={{ width: 200 }} />
          </Form.Item>
          <Divider>OSS配置</Divider>
          <Form.Item name="ossEndpoint" label="Endpoint">
            <Input placeholder="oss-cn-hangzhou.aliyuncs.com" />
          </Form.Item>
          <Form.Item name="ossBucket" label="Bucket">
            <Input placeholder="your-bucket-name" />
          </Form.Item>
          <Form.Item name="ossAccessKey" label="AccessKey ID">
            <Input.Password placeholder="AccessKey ID" />
          </Form.Item>
          <Form.Item name="ossSecretKey" label="AccessKey Secret">
            <Input.Password placeholder="AccessKey Secret" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={onSave}>保存设置</Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'security',
      label: '安全设置',
      children: (
        <Form layout="vertical">
          <Form.Item label="启用HTTPS">
            <Switch defaultChecked />
          </Form.Item>
          <Form.Item label="登录验证码">
            <Switch defaultChecked />
          </Form.Item>
          <Form.Item name="sessionTimeout" label="会话超时时间（分钟）">
            <InputNumber min={5} max={1440} defaultValue={30} style={{ width: 200 }} />
          </Form.Item>
          <Form.Item name="maxLoginAttempts" label="最大登录尝试次数">
            <InputNumber min={3} max={10} defaultValue={5} style={{ width: 200 }} />
          </Form.Item>
          <Form.Item name="passwordPolicy" label="密码策略">
            <Select defaultValue="medium" options={[
              { value: 'low', label: '低 - 至少6位' },
              { value: 'medium', label: '中 - 至少8位，含字母和数字' },
              { value: 'high', label: '高 - 至少10位，含大小写字母、数字和特殊字符' },
            ]} style={{ width: 300 }} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" icon={<SaveOutlined />} loading={loading} onClick={onSave}>保存设置</Button>
          </Form.Item>
        </Form>
      ),
    },
  ];

  return (
    <Card title="系统设置">
      <Tabs items={items} tabPosition="left" style={{ minHeight: 400 }} />
    </Card>
  );
};

export default SystemSettings;

