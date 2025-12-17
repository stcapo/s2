import axios from 'axios';
import type { Questionnaire, QuestionnaireResponse, User, ApiResponse } from '../types';

const API_BASE = 'http://localhost:8000/api/v1';

// 创建 axios 实例
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 问卷服务 API
export const questionnaireApi = {
  // 获取问卷列表
  getAll: async (page = 1, limit = 10): Promise<ApiResponse<Questionnaire[]>> => {
    const { data } = await api.get(`/questionnaires?page=${page}&limit=${limit}`);
    return data;
  },

  // 获取单个问卷
  getById: async (id: string): Promise<Questionnaire> => {
    const { data } = await api.get(`/questionnaires/${id}`);
    return data;
  },

  // 创建问卷
  create: async (questionnaire: Partial<Questionnaire>): Promise<Questionnaire> => {
    const { data } = await api.post('/questionnaires', questionnaire);
    return data;
  },

  // 更新问卷
  update: async (id: string, questionnaire: Partial<Questionnaire>): Promise<Questionnaire> => {
    const { data } = await api.put(`/questionnaires/${id}`, questionnaire);
    return data;
  },

  // 删除问卷
  delete: async (id: string): Promise<void> => {
    await api.delete(`/questionnaires/${id}`);
  },

  // 发布问卷
  publish: async (id: string): Promise<Questionnaire> => {
    const { data } = await api.post(`/questionnaires/${id}/publish`);
    return data;
  },
};

// 响应服务 API
export const responseApi = {
  // 提交响应
  submit: async (response: Partial<QuestionnaireResponse>): Promise<QuestionnaireResponse> => {
    const { data } = await api.post('/responses', response);
    return data;
  },

  // 获取问卷的所有响应
  getByQuestionnaire: async (questionnaireId: string): Promise<ApiResponse<QuestionnaireResponse[]>> => {
    const { data } = await api.get(`/responses/questionnaire/${questionnaireId}`);
    return data;
  },

  // 获取响应数量
  getCount: async (questionnaireId: string): Promise<{ count: number }> => {
    const { data } = await api.get(`/responses/count/${questionnaireId}`);
    return data;
  },

  // 获取统计数据
  getStats: async (questionnaireId: string): Promise<any> => {
    const { data } = await api.get(`/responses/stats/${questionnaireId}`);
    return data;
  },
};

// 用户服务 API
export const userApi = {
  // 获取用户列表
  getAll: async (page = 1, limit = 10): Promise<ApiResponse<User[]>> => {
    const { data } = await api.get(`/users?page=${page}&limit=${limit}`);
    return data;
  },

  // 创建用户
  create: async (user: Partial<User>): Promise<User> => {
    const { data } = await api.post('/users', user);
    return data;
  },
};

// 分析服务 API
export const analyticsApi = {
  // 获取问卷分析
  getAnalytics: async (questionnaireId: string): Promise<any> => {
    const { data } = await api.get(`/analytics/${questionnaireId}`);
    return data;
  },

  // 获取趋势数据
  getTrending: async (): Promise<any> => {
    const { data } = await api.get('/analytics/trending/list');
    return data;
  },
};

export default api;

