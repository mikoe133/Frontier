import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { message } from 'antd';
import type { AppHttpError } from './types';

const TOKEN_KEY = 'auth_token';

/** 防止多个 401 同时触发重复跳转 */
let isRedirectingToLogin = false;

function normalizeError(error: AxiosError): AppHttpError {
  if (error.response) {
    const { status, data } = error.response;
    const responseData = data as Record<string, unknown> | undefined;
    return {
      status,
      message: (responseData?.message as string) ?? error.message,
      code: responseData?.code as string | undefined,
      data: responseData,
    };
  }

  if (error.request !== undefined) {
    return {
      status: 0,
      message: '网络错误，请检查网络连接',
    };
  }

  return {
    status: -1,
    message: error.message,
  };
}

export function setupInterceptors(instance: AxiosInstance): void {
  // ── 请求拦截器 ──
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const skipAuth = (config as InternalAxiosRequestConfig & { skipAuth?: boolean }).skipAuth;
      if (!skipAuth) {
        const token = localStorage.getItem(TOKEN_KEY);
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error),
  );

  // ── 响应拦截器 ──
  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
      const httpError = normalizeError(error);
      const silent = (error.config as InternalAxiosRequestConfig & { silent?: boolean })?.silent;

      if (!silent) {
        switch (httpError.status) {
          case 401: {
            if (!isRedirectingToLogin) {
              isRedirectingToLogin = true;
              localStorage.removeItem(TOKEN_KEY);
              void message.error('登录已过期，请重新登录');
              setTimeout(() => {
                window.location.href = '/login';
                isRedirectingToLogin = false;
              }, 1000);
            }
            break;
          }
          case 403:
            void message.error('没有权限执行此操作');
            break;
          case 0:
            void message.error('网络错误，请检查网络连接');
            break;
          default:
            if (httpError.status >= 500) {
              void message.error('服务器错误，请稍后重试');
            }
            break;
        }
      }

      return Promise.reject(httpError);
    },
  );
}
