import api from '@/lib/axios';
import type { Journal } from '@/types';

export const cashBankApi = {
  // Get cash in transactions
  getCashIn: async (): Promise<Journal[]> => {
    const response = await api.get('/cash-bank/cash-in');
    return response.data.data;
  },

  // Get cash out transactions
  getCashOut: async (): Promise<Journal[]> => {
    const response = await api.get('/cash-bank/cash-out');
    return response.data.data;
  },

  // Get transfer transactions
  getTransfers: async (): Promise<Journal[]> => {
    const response = await api.get('/cash-bank/transfer');
    return response.data.data;
  },

  // Get cash/bank accounts
  getCashBankAccounts: async (): Promise<any[]> => {
    const response = await api.get('/cash-bank/accounts');
    return response.data.data;
  },

  // Create cash in
  createCashIn: async (data: any): Promise<Journal> => {
    const response = await api.post('/cash-bank/cash-in', data);
    return response.data.data;
  },

  // Create cash out
  createCashOut: async (data: any): Promise<Journal> => {
    const response = await api.post('/cash-bank/cash-out', data);
    return response.data.data;
  },

  // Create transfer
  createTransfer: async (data: any): Promise<Journal> => {
    const response = await api.post('/cash-bank/transfer', data);
    return response.data.data;
  },

  // Update transaction
  update: async (id: string, data: any): Promise<Journal> => {
    const response = await api.put(`/cash-bank/${id}`, data);
    return response.data.data;
  },

  // Delete transaction
  delete: async (id: string): Promise<void> => {
    await api.delete(`/cash-bank/${id}`);
  },

  // Post transaction (reuse journal endpoint)
  post: async (id: string): Promise<Journal> => {
    const response = await api.post(`/journals/${id}/post`);
    return response.data.data;
  },

  // Void transaction (reuse journal endpoint)
  void: async (id: string): Promise<Journal> => {
    const response = await api.post(`/journals/${id}/void`, {});
    return response.data.data;
  },
};
