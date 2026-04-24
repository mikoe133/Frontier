import type { AxiosRequestConfig } from 'axios';
import axiosInstance from './instance';

export type { ApiResponse, AppHttpError, RequestOptions } from './types';

type RequestConfig = AxiosRequestConfig;

const useAppRequest = {
  onGet: (url: string, config?: RequestConfig) => {
    return axiosInstance.get(url, config);
  },
  onPost: <T = Record<string, unknown>>(url: string, data?: T, config?: RequestConfig) => {
    return axiosInstance.post(url, data, config);
  },
  onPut: <T = Record<string, unknown>>(url: string, data?: T, config?: RequestConfig) => {
    return axiosInstance.put(url, data, config);
  },
  onDelete: (url: string, config?: RequestConfig) => {
    return axiosInstance.delete(url, config);
  },
};

export default useAppRequest;
