/**
 * 向后兼容导出 — 实际实现已迁移到 ./http/ 模块
 * 新代码推荐直接从 '@/utils/http' 导入
 */
export { default } from './http';
export type { ApiResponse, AppHttpError, RequestOptions } from './http';
