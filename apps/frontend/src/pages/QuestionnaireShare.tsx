import { useState } from 'react';
import { Card, Tabs, Input, Button, QRCode, Switch, DatePicker, InputNumber, message, Space, Divider, Alert } from 'antd';
import { CopyOutlined, QrcodeOutlined, LinkOutlined, MailOutlined, WechatOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const QuestionnaireShare = () => {
  const { id } = useParams();
  const [shareLink] = useState(`https://oqs.example.com/fill/${id || 'demo123'}`);
  const [shortLink] = useState('https://oqs.link/abc123');
  const [settings, setSettings] = useState({
    limitResponses: false,
    maxResponses: 100,
    limitTime: false,
    endTime: null,
    requireLogin: false,
    allowMultiple: false,
    showProgress: true,
  });

  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    message.success('链接已复制到剪贴板');
  };

  const items = [
    {
      key: 'link',
      label: <span><LinkOutlined /> 链接分享</span>,
      children: (
        <div>
          <div style={{ marginBottom: 24 }}>
            <h4>问卷链接</h4>
            <Input.Group compact>
              <Input value={shareLink} style={{ width: 'calc(100% - 80px)' }} readOnly />
              <Button type="primary" icon={<CopyOutlined />} onClick={() => copyLink(shareLink)}>复制</Button>
            </Input.Group>
          </div>
          <div style={{ marginBottom: 24 }}>
            <h4>短链接</h4>
            <Input.Group compact>
              <Input value={shortLink} style={{ width: 'calc(100% - 80px)' }} readOnly />
              <Button type="primary" icon={<CopyOutlined />} onClick={() => copyLink(shortLink)}>复制</Button>
            </Input.Group>
          </div>
        </div>
      ),
    },
    {
      key: 'qrcode',
      label: <span><QrcodeOutlined /> 二维码</span>,
      children: (
        <div style={{ textAlign: 'center' }}>
          <QRCode value={shareLink} size={200} style={{ marginBottom: 16 }} />
          <div>
            <Button type="primary" icon={<CopyOutlined />}>下载二维码</Button>
          </div>
          <p style={{ marginTop: 16, color: '#666' }}>扫描二维码即可填写问卷</p>
        </div>
      ),
    },
    {
      key: 'email',
      label: <span><MailOutlined /> 邮件邀请</span>,
      children: (
        <div>
          <Alert message="通过邮件邀请特定人员填写问卷" type="info" style={{ marginBottom: 16 }} />
          <Input.TextArea rows={4} placeholder="请输入邮箱地址，多个邮箱用逗号或换行分隔" style={{ marginBottom: 16 }} />
          <Input.TextArea rows={3} placeholder="邀请说明（可选）" style={{ marginBottom: 16 }} />
          <Button type="primary" icon={<MailOutlined />}>发送邀请</Button>
        </div>
      ),
    },
    {
      key: 'social',
      label: <span><WechatOutlined /> 社交分享</span>,
      children: (
        <div style={{ textAlign: 'center' }}>
          <Space size="large">
            <Button size="large" style={{ width: 100, height: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <WechatOutlined style={{ fontSize: 32, color: '#07c160' }} />
              <span>微信</span>
            </Button>
            <Button size="large" style={{ width: 100, height: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 32 }}>📱</span>
              <span>微博</span>
            </Button>
            <Button size="large" style={{ width: 100, height: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 32 }}>💬</span>
              <span>QQ</span>
            </Button>
          </Space>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Card title="分享问卷" style={{ marginBottom: 16 }}>
        <Tabs items={items} />
      </Card>

      <Card title="收集设置">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>限制回收数量</span>
            <Space>
              <Switch checked={settings.limitResponses} onChange={v => setSettings({ ...settings, limitResponses: v })} />
              {settings.limitResponses && <InputNumber min={1} value={settings.maxResponses} onChange={v => setSettings({ ...settings, maxResponses: v || 100 })} addonAfter="份" />}
            </Space>
          </div>
          <Divider style={{ margin: 0 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>设置截止时间</span>
            <Space>
              <Switch checked={settings.limitTime} onChange={v => setSettings({ ...settings, limitTime: v })} />
              {settings.limitTime && <DatePicker showTime placeholder="选择截止时间" />}
            </Space>
          </div>
          <Divider style={{ margin: 0 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>需要登录后填写</span>
            <Switch checked={settings.requireLogin} onChange={v => setSettings({ ...settings, requireLogin: v })} />
          </div>
          <Divider style={{ margin: 0 }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>允许重复填写</span>
            <Switch checked={settings.allowMultiple} onChange={v => setSettings({ ...settings, allowMultiple: v })} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default QuestionnaireShare;

