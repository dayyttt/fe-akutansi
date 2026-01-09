import api from '@/lib/axios';
import type { Account, ApiResponse } from '@/types';
import type { AccountFormData } from '@/types/form';
import { BaseApiService } from './base';

class AccountService extends BaseApiService {
  constructor() {
    super('/accounts');
  }

  async getTree(): Promise<Account[]> {
    const response = await api.get<ApiResponse<Account[]>>(`${this.basePath}/tree`);
    return response.data.data || response.data;
  }

  async getTypes(): Promise<string[]> {
    const response = await api.get<ApiResponse<string[]>>(`${this.basePath}/types`);
    return response.data.data || response.data;
  }

  async getBalance(id: string): Promise<number> {
    const response = await api.get<ApiResponse<{ balance: number }>>(`${this.basePath}/${id}/balance`);
    return response.data.data?.balance || 0;
  }

  async initializeDefault(): Promise<void> {
    await api.post(`${this.basePath}/initialize`);
  }

  async createAccount(data: AccountFormData): Promise<Account> {
    return this.create<Account>(data);
  }

  async updateAccount(id: string, data: AccountFormData): Promise<Account> {
    return this.update<Account>(id, data);
  }
}

export const accountService = new AccountService();
