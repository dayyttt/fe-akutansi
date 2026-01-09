import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { accountService } from '@/services/api';
import type { Account } from '@/types';
import type { AccountFormData } from '@/types/form';

export const useAccounts = (filters?: Record<string, any>) => {
  return useQuery({
    queryKey: ['accounts', filters],
    queryFn: () => accountService.getAll<Account>(filters),
  });
};

export const useAccount = (id: string) => {
  return useQuery({
    queryKey: ['accounts', id],
    queryFn: () => accountService.getById<Account>(id),
    enabled: !!id,
  });
};

export const useAccountTree = () => {
  return useQuery({
    queryKey: ['accounts', 'tree'],
    queryFn: () => accountService.getTree(),
  });
};

export const useAccountTypes = () => {
  return useQuery({
    queryKey: ['accounts', 'types'],
    queryFn: () => accountService.getTypes(),
  });
};

export const useAccountBalance = (id: string) => {
  return useQuery({
    queryKey: ['accounts', id, 'balance'],
    queryFn: () => accountService.getBalance(id),
    enabled: !!id,
  });
};

export const useCreateAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AccountFormData) => accountService.createAccount(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
    },
  });
};

export const useUpdateAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: AccountFormData }) =>
      accountService.updateAccount(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
    },
  });
};

export const useDeleteAccount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => accountService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
    },
  });
};
