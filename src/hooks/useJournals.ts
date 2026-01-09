import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { journalService } from '@/services/api';
import type { Journal } from '@/types';
import type { JournalFormData } from '@/types/form';

export const useJournals = (filters?: Record<string, any>) => {
  return useQuery({
    queryKey: ['journals', filters],
    queryFn: () => journalService.getAll<Journal>(filters),
  });
};

export const useJournal = (id: string) => {
  return useQuery({
    queryKey: ['journals', id],
    queryFn: () => journalService.getById<Journal>(id),
    enabled: !!id,
  });
};

export const useCreateJournal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: JournalFormData) => journalService.createJournal(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journals'] });
    },
  });
};

export const useUpdateJournal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: JournalFormData }) =>
      journalService.updateJournal(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journals'] });
    },
  });
};

export const useDeleteJournal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => journalService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journals'] });
    },
  });
};

export const usePostJournal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => journalService.post(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journals'] });
    },
  });
};

export const useVoidJournal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) =>
      journalService.void(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['journals'] });
    },
  });
};
