import { useState } from 'react';
import { Card, Table, Button, Modal, Form, Input, Tree, Tag, Space, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const UserRoles = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<any>(null);

  const roles = [
    { id: 1, name: '系统管理员', code: 'admin', description: '拥有所有权限', userCount: 2, status: 'active' },
    { id: 2, name: '问卷管理员', code: 'questionnaire_admin', description: '管理问卷相关功能', userCount: 5, status: 'active' },
    { id: 3, name: '数据分析员', code: 'analyst', description: '查看和分析问卷数据', userCount: 8, status: 'active' },
    { id: 4, name: '普通用户', code: 'user', description: '填写问卷', userCount: 156, status: 'active' },
    { id: 5, name: '访客', code: 'guest', description: '仅查看公开问卷', userCount: 0, status: 'inactive' },
  ];

  const permissionTree = [
    { title: '问卷管理', key: 'questionnaire', children: [
      { title: '创建问卷', key: 'questionnaire:create' },
      { title: '编辑问卷', key: 'questionnaire:edit' },
      { title: '删除问卷', key: 'questionnaire:delete' },
      { title: '发布问卷', key: 'questionnaire:publish' },
    ]},
    { title: '数据分析', key: 'analytics', children: [
      { title: '查看统计', key: 'analytics:view' },
      { title: '导出数据', key: 'analytics:export' },
    ]},
    { title: '用户管理', key: 'user', children: [
      { title: '查看用户', key: 'user:view' },
      { title: '编辑用户', key: 'user:edit' },
      { title: '删除用户', key: 'user:delete' },
    ]},
    { title: '系统设置', key: 'system', children: [
      { title: '基础设置', key: 'system:basic' },
      { title: '安全设置', key: 'system:security' },
    ]},
  ];

  const columns = [
    { title: '角色名称', dataIndex: 'name', key: 'name' },
    { title: '角色代码', dataIndex: 'code', key: 'code', render: (code: string) => <Tag>{code}</Tag> },
    { title: '描述', dataIndex: 'description', key: 'description' },
    { title: '用户数', dataIndex: 'userCount', key: 'userCount' },
    { title: '状态', dataIndex: 'status', key: 'status', render: (status: string) => (
      <Tag color={status === 'active' ? 'green' : 'default'}>{status === 'active' ? '启用' : '禁用'}</Tag>
    )},
    { title: '操作', key: 'action', render: (_: any, record: any) => (
      <Space>
        <Button type="link" icon={<EditOutlined />} onClick={() => { setEditingRole(record); setIsModalOpen(true); }}>编辑</Button>
        <Popconfirm title="确定删除此角色?" onConfirm={() => message.success('删除成功')}>
          <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
        </Popconfirm>
      </Space>
    )},
  ];

  return (
    <Card title="角色管理" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingRole(null); setIsModalOpen(true); }}>新增角色</Button>}>
      <Table columns={columns} dataSource={roles} rowKey="id" />
      
      <Modal title={editingRole ? '编辑角色' : '新增角色'} open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => { message.success('保存成功'); setIsModalOpen(false); }} width={600}>
        <Form layout="vertical" initialValues={editingRole}>
          <Form.Item name="name" label="角色名称" rules={[{ required: true }]}>
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item name="code" label="角色代码" rules={[{ required: true }]}>
            <Input placeholder="请输入角色代码" />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea placeholder="请输入角色描述" />
          </Form.Item>
          <Form.Item label="权限配置">
            <Tree checkable treeData={permissionTree} defaultExpandAll />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default UserRoles;

