import { useEffect, useState } from 'react';
import { Table, Button, Tag, Modal, Form, Input, Select, message, Typography, Card } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { userApi } from '../services/api';
import type { User } from '../types';

const { Title } = Typography;

// 模拟用户数据
const mockUsers: User[] = [
  { id: 1, username: 'admin', email: 'admin@example.com', fullName: '系统管理员', role: 'admin', status: 'active', createdAt: '2024-01-15T08:00:00Z' },
  { id: 2, username: 'zhangsan', email: 'zhangsan@example.com', fullName: '张三', role: 'user', status: 'active', createdAt: '2024-02-20T10:30:00Z' },
  { id: 3, username: 'lisi', email: 'lisi@example.com', fullName: '李四', role: 'user', status: 'active', createdAt: '2024-03-10T14:15:00Z' },
  { id: 4, username: 'wangwu', email: 'wangwu@example.com', fullName: '王五', role: 'respondent', status: 'active', createdAt: '2024-04-05T09:45:00Z' },
  { id: 5, username: 'zhaoliu', email: 'zhaoliu@example.com', fullName: '赵六', role: 'respondent', status: 'inactive', createdAt: '2024-05-12T16:20:00Z' },
  { id: 6, username: 'sunqi', email: 'sunqi@example.com', fullName: '孙七', role: 'user', status: 'active', createdAt: '2024-06-18T11:00:00Z' },
  { id: 7, username: 'zhouba', email: 'zhouba@example.com', fullName: '周八', role: 'respondent', status: 'active', createdAt: '2024-07-22T13:30:00Z' },
  { id: 8, username: 'wujiu', email: 'wujiu@example.com', fullName: '吴九', role: 'user', status: 'active', createdAt: '2024-08-08T15:45:00Z' },
  { id: 9, username: 'zhengshi', email: 'zhengshi@example.com', fullName: '郑十', role: 'admin', status: 'active', createdAt: '2024-09-14T08:30:00Z' },
  { id: 10, username: 'chenyi', email: 'chenyi@example.com', fullName: '陈一', role: 'respondent', status: 'inactive', createdAt: '2024-10-01T10:00:00Z' },
];

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => { loadUsers(); }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await userApi.getAll(1, 50);
      if (res.data && res.data.length > 0) {
        setUsers(res.data);
      } else {
        setUsers(mockUsers);
      }
    } catch (e) {
      console.error(e);
      setUsers(mockUsers);
    }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    try {
      const values = await form.validateFields();
      await userApi.create(values);
      message.success('创建成功');
      setModalVisible(false);
      form.resetFields();
      loadUsers();
    } catch (e) { message.error('创建失败'); }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    { title: '姓名', dataIndex: 'fullName', key: 'fullName' },
    { title: '角色', dataIndex: 'role', key: 'role',
      render: (role: string) => {
        const config = { admin: { color: 'red', text: '管理员' }, user: { color: 'blue', text: '用户' }, 
          respondent: { color: 'green', text: '填写者' } };
        const c = config[role as keyof typeof config] || { color: 'default', text: role };
        return <Tag color={c.color}>{c.text}</Tag>;
      }
    },
    { title: '状态', dataIndex: 'status', key: 'status',
      render: (status: string) => <Tag color={status === 'active' ? 'green' : 'red'}>{status === 'active' ? '正常' : '禁用'}</Tag>
    },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString('zh-CN') },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Title level={3}>用户管理</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalVisible(true)}>添加用户</Button>
      </div>
      <Card>
        <Table dataSource={users} columns={columns} rowKey="id" loading={loading}
          pagination={{ pageSize: 10, showTotal: total => `共 ${total} 条记录` }} />
      </Card>
      <Modal title="添加用户" open={modalVisible} onOk={handleCreate} onCancel={() => setModalVisible(false)}
        okText="确定" cancelText="取消">
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email', message: '请输入有效邮箱' }]}>
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="fullName" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item name="role" label="角色" initialValue="user">
            <Select options={[{ value: 'admin', label: '管理员' }, { value: 'user', label: '用户' }, { value: 'respondent', label: '填写者' }]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

