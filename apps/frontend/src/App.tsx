import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import AppHeader from './components/Header';
import AppSider from './components/Sider';
import Dashboard from './pages/Dashboard';
import QuestionnaireList from './pages/QuestionnaireList';
import QuestionnaireEditor from './pages/QuestionnaireEditor';
import QuestionnaireFill from './pages/QuestionnaireFill';
import QuestionnaireTemplates from './pages/QuestionnaireTemplates';
import QuestionnaireImport from './pages/QuestionnaireImport';
import QuestionnairePreview from './pages/QuestionnairePreview';
import QuestionnaireShare from './pages/QuestionnaireShare';
import ResponseList from './pages/ResponseList';
import ResponseDetail from './pages/ResponseDetail';
import Analytics from './pages/Analytics';
import ReportBuilder from './pages/ReportBuilder';
import ReportExport from './pages/ReportExport';
import UserList from './pages/UserList';
import UserRoles from './pages/UserRoles';
import UserProfile from './pages/UserProfile';
import SystemSettings from './pages/SystemSettings';
import EmailSettings from './pages/EmailSettings';
import NotificationSettings from './pages/NotificationSettings';
import Help from './pages/Help';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

const { Content } = Layout;

function App() {
  return (
    <Router>
      <Routes>
        {/* 公开页面 - 无侧边栏 */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/q/:id" element={<QuestionnaireFill />} />

        {/* 管理后台页面 - 有侧边栏 */}
        <Route path="/*" element={
          <Layout style={{ minHeight: '100vh' }}>
            <AppHeader />
            <Layout>
              <AppSider />
              <Layout style={{ padding: '24px' }}>
                <Content style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    {/* 问卷管理 */}
                    <Route path="/questionnaires" element={<QuestionnaireList />} />
                    <Route path="/questionnaires/new" element={<QuestionnaireEditor />} />
                    <Route path="/questionnaires/templates" element={<QuestionnaireTemplates />} />
                    <Route path="/questionnaires/import" element={<QuestionnaireImport />} />
                    <Route path="/questionnaires/:id/edit" element={<QuestionnaireEditor />} />
                    <Route path="/questionnaires/:id/preview" element={<QuestionnairePreview />} />
                    <Route path="/questionnaires/:id/share" element={<QuestionnaireShare />} />
                    {/* 答卷管理 */}
                    <Route path="/responses" element={<ResponseList />} />
                    <Route path="/responses/:id" element={<ResponseDetail />} />
                    {/* 数据分析 */}
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/analytics/:id" element={<Analytics />} />
                    <Route path="/reports/builder" element={<ReportBuilder />} />
                    <Route path="/reports/export" element={<ReportExport />} />
                    {/* 用户管理 */}
                    <Route path="/users" element={<UserList />} />
                    <Route path="/users/roles" element={<UserRoles />} />
                    <Route path="/profile" element={<UserProfile />} />
                    {/* 系统设置 */}
                    <Route path="/settings" element={<SystemSettings />} />
                    <Route path="/settings/email" element={<EmailSettings />} />
                    <Route path="/settings/notification" element={<NotificationSettings />} />
                    {/* 帮助与关于 */}
                    <Route path="/help" element={<Help />} />
                    <Route path="/about" element={<About />} />
                  </Routes>
                </Content>
              </Layout>
            </Layout>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;

