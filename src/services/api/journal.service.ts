import api from '@/lib/axios';
import type { Journal, ApiResponse } from '@/types';
import type { JournalFormData } from '@/types/form';
import { BaseApiService } from './base';

class JournalService extends BaseApiService {
  constructor() {
    super('/journals');
  }

  async post(id: string): Promise<Journal> {
    const response = await api.post<ApiResponse<Journal>>(`${this.basePath}/${id}/post`);
    return response.data.data || response.data;
  }

  async void(id: string, reason?: string): Promise<Journal> {
    const response = await api.post<ApiResponse<Journal>>(`${this.basePath}/${id}/void`, { reason });
    return response.data.data || response.data;
  }

  async getLedger(accountId: string, startDate?: string, endDate?: string): Promise<any> {
    const response = await api.get<ApiResponse<any>>(`${this.basePath}/ledger/${accountId}`, {
      params: { start_date: startDate, end_date: endDate },
    });
    return response.data.data || response.data;
  }

  async createJournal(data: JournalFormData): Promise<Journal> {
    return this.create<Journal>(data);
  }

  async updateJournal(id: string, data: JournalFormData): Promise<Journal> {
    return this.update<Journal>(id, data);
  }
}

export const journalService = new JournalService();
