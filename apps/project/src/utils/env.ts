interface AppEnv {
  /** API 基础 URL */
  API_BASE_URL: string;
  /** 电路 API URL */
  API_CIRCUIT_URL: string;
  /** 环境标识 */
  ENV: string;
  /** 应用标题 */
  APP_TITLE: string;
  /** 是否调试模式 */
  DEBUG: boolean;
  /** 请求超时（毫秒） */
  TIMEOUT: number;
}

interface EnvSchemaItem {
  key: string;
  required: boolean;
  defaultValue?: string;
}

const schema: EnvSchemaItem[] = [
  { key: 'VITE_API_BASE_URL', required: true, defaultValue: '/api' },
  { key: 'VITE_API_CIRCUIT_URL', required: false, defaultValue: '' },
  { key: 'VITE_ENV', required: false, defaultValue: 'development' },
  { key: 'VITE_APP_TITLE', required: false, defaultValue: 'App' },
  { key: 'VITE_DEBUG', required: false, defaultValue: 'false' },
  { key: 'VITE_TIMEOUT', required: false, defaultValue: '30000' },
];

function getEnvVar(key: string, defaultValue?: string): string {
  const value = (import.meta.env[key] as string | undefined) ?? defaultValue ?? '';
  return value;
}

/**
 * 校验环境变量，缺失必需变量时在 dev 环境抛错，prod 环境 console.warn
 */
export function validateEnv(): void {
  const missing: string[] = [];

  for (const item of schema) {
    const value = import.meta.env[item.key] as string | undefined;
    if (item.required && !value && !item.defaultValue) {
      missing.push(item.key);
    }
  }

  if (missing.length > 0) {
    const msg = `Missing required environment variables: ${missing.join(', ')}`;
    if (import.meta.env.DEV) {
      throw new Error(msg);
    } else {
      console.warn(`[env] ${msg}`);
    }
  }
}

/**
 * 类型安全的环境变量对象 — 替代散落的 import.meta.env 直接访问
 */
export const env: AppEnv = {
  API_BASE_URL: getEnvVar('VITE_API_BASE_URL', '/api'),
  API_CIRCUIT_URL: getEnvVar('VITE_API_CIRCUIT_URL', ''),
  ENV: getEnvVar('VITE_ENV', 'development'),
  APP_TITLE: getEnvVar('VITE_APP_TITLE', 'App'),
  DEBUG: getEnvVar('VITE_DEBUG', 'false') === 'true',
  TIMEOUT: Number(getEnvVar('VITE_TIMEOUT', '30000')),
};
