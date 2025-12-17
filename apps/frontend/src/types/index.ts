// 问卷类型
export interface Questionnaire {
  id: string;
  title: string;
  description?: string;
  creatorId?: string;
  createdBy?: string;
  status: 'draft' | 'published' | 'archived';
  responseCount?: number;
  viewCount?: number;
  currentVersion?: number;
  metadata?: {
    questions: Question[];
  };
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string | null;
  archivedAt?: string | null;
}

// 问题类型
export interface Question {
  id: string;
  type: 'single' | 'multiple' | 'text' | 'rating';
  title: string;
  required: boolean;
  options?: Option[];
}

// 选项类型
export interface Option {
  id: string;
  label: string;
  value: string;
}

// 响应类型
export interface QuestionnaireResponse {
  _id: string;
  questionnaireId: string;
  respondentId: string;
  answers: Answer[];
  submittedAt: string;
  ipAddress: string;
  userAgent: string;
}

// 答案类型
export interface Answer {
  questionId: string;
  value: string | string[];
}

// 用户类型
export interface User {
  id: string | number;
  username: string;
  email: string;
  fullName: string;
  role: 'admin' | 'user' | 'respondent';
  status: 'active' | 'inactive';
  createdAt: string;
}

// 统计类型
export interface AnalyticsData {
  questionnaireId: string;
  totalResponses: number;
  questionStats: QuestionStat[];
}

export interface QuestionStat {
  questionId: string;
  questionTitle: string;
  optionCounts: { [key: string]: number };
}

// API 响应类型
export interface ApiResponse<T> {
  data: T;
  total?: number;
  message?: string;
}

