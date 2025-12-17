import { Layout, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  FormOutlined,
  BarChartOutlined,
  UserOutlined,
  PlusOutlined,
  FileTextOutlined,
  SettingOutlined,
  QuestionCircleOutlined,
  InfoCircleOutlined,
  TeamOutlined,
  MailOutlined,
  BellOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

const { Sider } = Layout;

const menuItems: MenuProps['items'] = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '控制台',
  },
  {
    key: 'questionnaires',
    icon: <FormOutlined />,
    label: '问卷管理',
    children: [
      { key: '/questionnaires', label: '问卷列表' },
      { key: '/questionnaires/new', icon: <PlusOutlined />, label: '创建问卷' },
      { key: '/questionnaires/templates', label: '问卷模板' },
      { key: '/questionnaires/import', label: '导入问卷' },
    ],
  },
  {
    key: 'responses',
    icon: <FileTextOutlined />,
    label: '答卷管理',
    children: [
      { key: '/responses', label: '答卷列表' },
    ],
  },
  {
    key: 'analytics',
    icon: <BarChartOutlined />,
    label: '数据分析',
    children: [
      { key: '/analytics', label: '统计分析' },
      { key: '/reports/builder', label: '报表生成' },
      { key: '/reports/export', label: '报表导出' },
    ],
  },
  {
    key: 'users',
    icon: <UserOutlined />,
    label: '用户管理',
    children: [
      { key: '/users', label: '用户列表' },
      { key: '/users/roles', icon: <TeamOutlined />, label: '角色管理' },
    ],
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: '系统设置',
    children: [
      { key: '/settings', label: '基础设置' },
      { key: '/settings/email', icon: <MailOutlined />, label: '邮件设置' },
      { key: '/settings/notification', icon: <BellOutlined />, label: '通知设置' },
    ],
  },
  {
    key: '/help',
    icon: <QuestionCircleOutlined />,
    label: '帮助中心',
  },
  {
    key: '/about',
    icon: <InfoCircleOutlined />,
    label: '关于系统',
  },
];

export default function AppSider() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
  };

  return (
    <Sider width={220} style={{ background: '#fff' }}>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={['questionnaires']}
        style={{ height: '100%', borderRight: 0 }}
        items={menuItems}
        onClick={handleClick}
      />
    </Sider>
  );
}

