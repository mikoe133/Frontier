/** 统一后端 API 响应结构 */
export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}

/** 规范化的 HTTP 错误 */
export interface AppHttpError {
  status: number;
  message: string;
  code?: string;
  data?: unknown;
}

/** 请求配置扩展 */
export interface RequestOptions {
  /** 是否跳过 token 注入（用于登录等公开接口） */
  skipAuth?: boolean;
  /** 是否静默错误（不弹出提示） */
  silent?: boolean;
}
