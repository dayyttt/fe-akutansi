import api from '@/lib/axios';

export interface DashboardStatistics {
  revenue: number;
  expenses: number;
  net_profit: number;
  active_invoices: number;
  receivables: number;
  payables: number;
}

export interface CashFlowData {
  month: string;
  income: number;
  expense: number;
}

export interface ProfitData {
  month: string;
  profit: number;
}

export interface RevenueCategory {
  name: string;
  value: number;
  color: string;
}

export interface ExpenseBreakdown {
  category: string;
  amount: number;
}

export interface ArApData {
  month: string;
  receivable: number;
  payable: number;
}

export interface RecentTransaction {
  id: string;
  transaction_number: string;
  date: string;
  description: string;
  type: string;
  amount: number;
  status: string;
}

export const dashboardApi = {
  getStatistics: async (params?: { start_date?: string; end_date?: string }): Promise<DashboardStatistics> => {
    const response = await api.get('/dashboard/statistics', { params });
    return response.data.data;
  },

  getCashFlow: async (months = 6): Promise<CashFlowData[]> => {
    const response = await api.get('/dashboard/cash-flow', { params: { months } });
    return response.data.data;
  },

  getProfitTrend: async (months = 6): Promise<ProfitData[]> => {
    const response = await api.get('/dashboard/profit-trend', { params: { months } });
    return response.data.data;
  },

  getRevenueByCategory: async (params?: { start_date?: string; end_date?: string }): Promise<RevenueCategory[]> => {
    const response = await api.get('/dashboard/revenue-by-category', { params });
    return response.data.data;
  },

  getExpenseBreakdown: async (params?: { start_date?: string; end_date?: string }): Promise<ExpenseBreakdown[]> => {
    const response = await api.get('/dashboard/expense-breakdown', { params });
    return response.data.data;
  },

  getArApTrend: async (months = 6): Promise<ArApData[]> => {
    const response = await api.get('/dashboard/ar-ap-trend', { params: { months } });
    return response.data.data;
  },

  getRecentTransactions: async (limit = 5): Promise<RecentTransaction[]> => {
    const response = await api.get('/dashboard/recent-transactions', { params: { limit } });
    return response.data.data;
  },
};
