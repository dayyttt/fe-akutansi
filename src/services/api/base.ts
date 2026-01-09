import api from '@/lib/axios';
import type { ApiResponse, PaginatedResponse } from '@/types';

export class BaseApiService {
  protected basePath: string;

  constructor(basePath: string) {
    this.basePath = basePath;
  }

  async getAll<T>(params?: Record<string, any>): Promise<T[]> {
    const response = await api.get<ApiResponse<T[]>>(this.basePath, { params });
    return Array.isArray(response.data) ? response.data : response.data.data || [];
  }

  async getPaginated<T>(params?: Record<string, any>): Promise<PaginatedResponse<T>> {
    const response = await api.get<PaginatedResponse<T>>(this.basePath, { params });
    return response.data;
  }

  async getById<T>(id: string): Promise<T> {
    const response = await api.get<ApiResponse<T>>(`${this.basePath}/${id}`);
    return (response.data.data || response.data) as T;
  }

  async create<T>(data: any): Promise<T> {
    const response = await api.post<ApiResponse<T>>(this.basePath, data);
    return (response.data.data || response.data) as T;
  }

  async update<T>(id: string, data: any): Promise<T> {
    const response = await api.put<ApiResponse<T>>(`${this.basePath}/${id}`, data);
    return (response.data.data || response.data) as T;
  }

  async delete(id: string): Promise<void> {
    await api.delete(`${this.basePath}/${id}`);
  }
}
