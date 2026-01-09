import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/services/api/dashboard';

export function useDashboardStatistics(params?: { start_date?: string; end_date?: string }) {
  return useQuery({
    queryKey: ['dashboard-statistics', params],
    queryFn: () => dashboardApi.getStatistics(params),
    staleTime: 60000, // 1 minute
  });
}

export function useCashFlowData(months = 6) {
  return useQuery({
    queryKey: ['dashboard-cash-flow', months],
    queryFn: () => dashboardApi.getCashFlow(months),
    staleTime: 60000,
  });
}

export function useProfitTrend(months = 6) {
  return useQuery({
    queryKey: ['dashboard-profit-trend', months],
    queryFn: () => dashboardApi.getProfitTrend(months),
    staleTime: 60000,
  });
}

export function useRevenueByCategory(params?: { start_date?: string; end_date?: string }) {
  return useQuery({
    queryKey: ['dashboard-revenue-category', params],
    queryFn: () => dashboardApi.getRevenueByCategory(params),
    staleTime: 60000,
  });
}

export function useExpenseBreakdown(params?: { start_date?: string; end_date?: string }) {
  return useQuery({
    queryKey: ['dashboard-expense-breakdown', params],
    queryFn: () => dashboardApi.getExpenseBreakdown(params),
    staleTime: 60000,
  });
}

export function useArApTrend(months = 6) {
  return useQuery({
    queryKey: ['dashboard-ar-ap-trend', months],
    queryFn: () => dashboardApi.getArApTrend(months),
    staleTime: 60000,
  });
}

export function useRecentTransactions(limit = 5) {
  return useQuery({
    queryKey: ['dashboard-recent-transactions', limit],
    queryFn: () => dashboardApi.getRecentTransactions(limit),
    staleTime: 30000, // 30 seconds
  });
}
