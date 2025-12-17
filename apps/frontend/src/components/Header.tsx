import { Layout, Typography, Space, Avatar, Dropdown } from 'antd';
import { UserOutlined, LogoutOutlined, SettingOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';

const { Header } = Layout;
const { Title } = Typography;

const items: MenuProps['items'] = [
  { key: 'profile', icon: <UserOutlined />, label: '个人信息' },
  { key: 'settings', icon: <SettingOutlined />, label: '系统设置' },
  { type: 'divider' },
  { key: 'logout', icon: <LogoutOutlined />, label: '退出登录' },
];

export default function AppHeader() {
  return (
    <Header style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between',
      padding: '0 24px',
      background: '#001529'
    }}>
      <Space>
        <div style={{ 
          width: 40, 
          height: 40, 
          background: '#1890ff', 
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 'bold',
          fontSize: 18
        }}>
          问
        </div>
        <Title level={4} style={{ margin: 0, color: '#fff' }}>
          OQS 在线问卷系统
        </Title>
      </Space>
      
      <Space size="large">
        <Dropdown menu={{ items }} placement="bottomRight">
          <Space style={{ cursor: 'pointer', color: '#fff' }}>
            <Avatar icon={<UserOutlined />} style={{ background: '#1890ff' }} />
            <span>管理员</span>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
}

