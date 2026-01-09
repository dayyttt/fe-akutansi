// Form Types
export interface JournalFormData {
  transaction_date: string;
  description: string;
  reference?: string;
  lines: JournalLineFormData[];
}

export interface JournalLineFormData {
  account_id: string;
  debit: number;
  credit: number;
  description?: string;
}

export interface AccountFormData {
  code: string;
  name: string;
  type: string;
  parent_id?: string;
  description?: string;
  is_active: boolean;
}

export interface ContactFormData {
  code: string;
  name: string;
  type: 'customer' | 'supplier' | 'both';
  email?: string;
  phone?: string;
  address?: string;
  tax_number?: string;
  is_active: boolean;
}

export interface InvoiceFormData {
  invoice_date: string;
  due_date: string;
  contact_id: string;
  reference?: string;
  notes?: string;
  items: InvoiceItemFormData[];
}

export interface InvoiceItemFormData {
  description: string;
  quantity: number;
  unit_price: number;
  tax_rate: number;
  discount_rate: number;
}
