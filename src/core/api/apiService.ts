import { type AxiosRequestConfig } from "axios";
import axiosClient from "./axiosClient";

export interface ApiResponseList<DataType> {
  result_count: number;
  total_pages: number;
  next_page: string | null;
  previous_page: string | null;
  has_next: boolean;
  has_previous: boolean;
  total_results: number;
  current_page: number;
  results: DataType;
}

export interface ApiResponse<DataType> {
  message: string;
  data: DataType;
  status: boolean;
}

export interface RequestOptions {
  params?: Record<string, unknown>;
  data?: unknown;
  onUploadProgress?: AxiosRequestConfig["onUploadProgress"];
}

export class ApiService {
  /**
   * GET request with better type safety
   */
  static async get<T = unknown>(
    endpoint: string,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const response = await axiosClient.get<ApiResponse<T>>(endpoint, {
      params: options?.params,
    });
    return response.data;
  }

  /**
   * GET request for paginated lists
   */
  static async getList<T = unknown>(
    endpoint: string,
    options?: RequestOptions
  ): Promise<ApiResponse<ApiResponseList<T>>> {
    const response = await axiosClient.get<ApiResponse<ApiResponseList<T>>>(
      endpoint,
      {
        params: options?.params,
      }
    );
    return response.data;
  }

  /**
   * POST request
   */
  static async post<T = unknown>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const response = await axiosClient.post<ApiResponse<T>>(endpoint, data, {
      params: options?.params,
      onUploadProgress: options?.onUploadProgress,
    });
    return response.data;
  }

  /**
   * PUT request
   */
  static async put<T = unknown>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const response = await axiosClient.put<ApiResponse<T>>(endpoint, data, {
      params: options?.params,
      onUploadProgress: options?.onUploadProgress,
    });
    return response.data;
  }

  /**
   * PATCH request
   */
  static async patch<T = unknown>(
    endpoint: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const response = await axiosClient.patch<ApiResponse<T>>(endpoint, data, {
      params: options?.params,
      onUploadProgress: options?.onUploadProgress,
    });
    return response.data;
  }

  /**
   * DELETE request
   */
  static async delete<T = unknown>(
    endpoint: string,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const response = await axiosClient.delete<ApiResponse<T>>(endpoint, {
      params: options?.params,
      data: options?.data,
    });
    return response.data;
  }
}

export default ApiService;
