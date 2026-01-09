import api from '@/lib/axios';

export interface UnpaidInvoice {
  id: string;
  invoice_number: string;
  contact: {
    id: string;
    name: string;
    company_name?: string;
  };
  invoice_date: string;
  due_date: string;
  total: number;
  paid_amount: number;
  balance_due: number;
  status: string;
}

export const invoiceApi = {
  // Get unpaid invoices for cash in picker
  getUnpaidInvoices: async (search?: string): Promise<UnpaidInvoice[]> => {
    const params: any = {
      type: 'sales',
      unpaid: 1,
      per_page: 50,
    };
    
    if (search) {
      params.search = search;
    }
    
    const response = await api.get('/invoices/unpaid/list', { params });
    return response.data.data;
  },
};
