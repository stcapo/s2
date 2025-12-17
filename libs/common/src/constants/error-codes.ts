/**
 * Error codes for OQS system
 * Used for consistent error handling across all services
 */

export enum ErrorCode {
  // Authentication & Authorization (1000-1099)
  UNAUTHORIZED = 'ERR_1001',
  FORBIDDEN = 'ERR_1002',
  INVALID_CREDENTIALS = 'ERR_1003',
  TOKEN_EXPIRED = 'ERR_1004',
  TOKEN_INVALID = 'ERR_1005',
  INSUFFICIENT_PERMISSIONS = 'ERR_1006',

  // User Service (1100-1199)
  USER_NOT_FOUND = 'ERR_1101',
  USER_ALREADY_EXISTS = 'ERR_1102',
  USER_INACTIVE = 'ERR_1103',
  INVALID_USER_DATA = 'ERR_1104',
  PASSWORD_WEAK = 'ERR_1105',

  // Questionnaire Service (1200-1299)
  QUESTIONNAIRE_NOT_FOUND = 'ERR_1201',
  QUESTIONNAIRE_INVALID = 'ERR_1202',
  QUESTIONNAIRE_ARCHIVED = 'ERR_1203',
  QUESTION_INVALID = 'ERR_1204',
  TEMPLATE_NOT_FOUND = 'ERR_1205',

  // Response Service (1300-1399)
  RESPONSE_NOT_FOUND = 'ERR_1301',
  RESPONSE_INVALID = 'ERR_1302',
  RESPONSE_VALIDATION_FAILED = 'ERR_1303',
  ANSWER_INVALID = 'ERR_1304',
  RESPONSE_ALREADY_SUBMITTED = 'ERR_1305',

  // Analytics Service (1400-1499)
  ANALYTICS_NOT_FOUND = 'ERR_1401',
  ANALYTICS_COMPUTATION_FAILED = 'ERR_1402',

  // Export Service (1500-1599)
  EXPORT_NOT_FOUND = 'ERR_1501',
  EXPORT_FAILED = 'ERR_1502',
  EXPORT_FORMAT_INVALID = 'ERR_1503',

  // File Service (1600-1699)
  FILE_NOT_FOUND = 'ERR_1601',
  FILE_UPLOAD_FAILED = 'ERR_1602',
  FILE_TOO_LARGE = 'ERR_1603',
  FILE_TYPE_INVALID = 'ERR_1604',

  // Notification Service (1700-1799)
  NOTIFICATION_FAILED = 'ERR_1701',
  TEMPLATE_NOT_FOUND_NOTIF = 'ERR_1702',

  // Database (1800-1899)
  DATABASE_ERROR = 'ERR_1801',
  DATABASE_CONNECTION_FAILED = 'ERR_1802',
  TRANSACTION_FAILED = 'ERR_1803',

  // Cache (1900-1999)
  CACHE_ERROR = 'ERR_1901',
  CACHE_MISS = 'ERR_1902',

  // Rate Limiting (2000-2099)
  RATE_LIMIT_EXCEEDED = 'ERR_2001',

  // Validation (2100-2199)
  VALIDATION_FAILED = 'ERR_2101',
  INVALID_INPUT = 'ERR_2102',
  MISSING_REQUIRED_FIELD = 'ERR_2103',

  // Service Communication (2200-2299)
  SERVICE_UNAVAILABLE = 'ERR_2201',
  SERVICE_TIMEOUT = 'ERR_2202',
  GRPC_ERROR = 'ERR_2203',

  // General (9000-9999)
  INTERNAL_SERVER_ERROR = 'ERR_9001',
  NOT_IMPLEMENTED = 'ERR_9002',
  UNKNOWN_ERROR = 'ERR_9999',
}

export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  [ErrorCode.UNAUTHORIZED]: '未授权',
  [ErrorCode.FORBIDDEN]: '禁止访问',
  [ErrorCode.INVALID_CREDENTIALS]: '无效的凭证',
  [ErrorCode.TOKEN_EXPIRED]: '令牌已过期',
  [ErrorCode.TOKEN_INVALID]: '令牌无效',
  [ErrorCode.INSUFFICIENT_PERMISSIONS]: '权限不足',

  [ErrorCode.USER_NOT_FOUND]: '用户未找到',
  [ErrorCode.USER_ALREADY_EXISTS]: '用户已存在',
  [ErrorCode.USER_INACTIVE]: '用户已停用',
  [ErrorCode.INVALID_USER_DATA]: '无效的用户数据',
  [ErrorCode.PASSWORD_WEAK]: '密码强度不足',

  [ErrorCode.QUESTIONNAIRE_NOT_FOUND]: '问卷未找到',
  [ErrorCode.QUESTIONNAIRE_INVALID]: '问卷无效',
  [ErrorCode.QUESTIONNAIRE_ARCHIVED]: '问卷已归档',
  [ErrorCode.QUESTION_INVALID]: '问题无效',
  [ErrorCode.TEMPLATE_NOT_FOUND]: '模板未找到',

  [ErrorCode.RESPONSE_NOT_FOUND]: '回复未找到',
  [ErrorCode.RESPONSE_INVALID]: '回复无效',
  [ErrorCode.RESPONSE_VALIDATION_FAILED]: '回复验证失败',
  [ErrorCode.ANSWER_INVALID]: '答案无效',
  [ErrorCode.RESPONSE_ALREADY_SUBMITTED]: '回复已提交',

  [ErrorCode.ANALYTICS_NOT_FOUND]: '分析数据未找到',
  [ErrorCode.ANALYTICS_COMPUTATION_FAILED]: '分析计算失败',

  [ErrorCode.EXPORT_NOT_FOUND]: '导出任务未找到',
  [ErrorCode.EXPORT_FAILED]: '导出失败',
  [ErrorCode.EXPORT_FORMAT_INVALID]: '导出格式无效',

  [ErrorCode.FILE_NOT_FOUND]: '文件未找到',
  [ErrorCode.FILE_UPLOAD_FAILED]: '文件上传失败',
  [ErrorCode.FILE_TOO_LARGE]: '文件过大',
  [ErrorCode.FILE_TYPE_INVALID]: '文件类型无效',

  [ErrorCode.NOTIFICATION_FAILED]: '通知发送失败',
  [ErrorCode.TEMPLATE_NOT_FOUND_NOTIF]: '通知模板未找到',

  [ErrorCode.DATABASE_ERROR]: '数据库错误',
  [ErrorCode.DATABASE_CONNECTION_FAILED]: '数据库连接失败',
  [ErrorCode.TRANSACTION_FAILED]: '事务失败',

  [ErrorCode.CACHE_ERROR]: '缓存错误',
  [ErrorCode.CACHE_MISS]: '缓存未命中',

  [ErrorCode.RATE_LIMIT_EXCEEDED]: '请求过于频繁',
  [ErrorCode.VALIDATION_FAILED]: '验证失败',
  [ErrorCode.INVALID_INPUT]: '无效的输入',
  [ErrorCode.MISSING_REQUIRED_FIELD]: '缺少必需字段',

  [ErrorCode.SERVICE_UNAVAILABLE]: '服务不可用',
  [ErrorCode.SERVICE_TIMEOUT]: '服务超时',
  [ErrorCode.GRPC_ERROR]: 'gRPC错误',

  [ErrorCode.INTERNAL_SERVER_ERROR]: '内部服务器错误',
  [ErrorCode.NOT_IMPLEMENTED]: '未实现',
  [ErrorCode.UNKNOWN_ERROR]: '未知错误',
};

