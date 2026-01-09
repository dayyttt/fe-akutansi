import { useQuery } from '@tanstack/react-query';
import { invoiceApi } from '@/services/api/invoice';

// Get unpaid invoices for picker
export function useUnpaidInvoices(search?: string) {
  return useQuery({
    queryKey: ['unpaid-invoices', search],
    queryFn: () => invoiceApi.getUnpaidInvoices(search),
    staleTime: 30000, // 30 seconds
  });
}
