import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cashBankApi } from '@/services/api/cashBank';
// import type { Journal } from '@/types';

// Get cash in transactions
export function useCashIn() {
  return useQuery({
    queryKey: ['cash-in'],
    queryFn: cashBankApi.getCashIn,
  });
}

// Get cash out transactions
export function useCashOut() {
  return useQuery({
    queryKey: ['cash-out'],
    queryFn: cashBankApi.getCashOut,
  });
}

// Get transfer transactions
export function useTransfers() {
  return useQuery({
    queryKey: ['transfers'],
    queryFn: cashBankApi.getTransfers,
  });
}

// Get cash/bank accounts
export function useCashBankAccounts() {
  return useQuery({
    queryKey: ['cash-bank-accounts'],
    queryFn: cashBankApi.getCashBankAccounts,
  });
}

// Create cash in
export function useCreateCashIn() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: cashBankApi.createCashIn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cash-in'] });
    },
  });
}

// Create cash out
export function useCreateCashOut() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: cashBankApi.createCashOut,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cash-out'] });
    },
  });
}

// Create transfer
export function useCreateTransfer() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: cashBankApi.createTransfer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
    },
  });
}

// Update transaction
export function useUpdateCashBank() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => 
      cashBankApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cash-in'] });
      queryClient.invalidateQueries({ queryKey: ['cash-out'] });
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
    },
  });
}

// Delete transaction
export function useDeleteCashBank() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: cashBankApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cash-in'] });
      queryClient.invalidateQueries({ queryKey: ['cash-out'] });
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
    },
  });
}

// Post transaction (reuse journal post)
export function usePostCashBank() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => cashBankApi.post(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cash-in'] });
      queryClient.invalidateQueries({ queryKey: ['cash-out'] });
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
    },
  });
}

// Void transaction (reuse journal void)
export function useVoidCashBank() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id }: { id: string }) => cashBankApi.void(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cash-in'] });
      queryClient.invalidateQueries({ queryKey: ['cash-out'] });
      queryClient.invalidateQueries({ queryKey: ['transfers'] });
    },
  });
}
