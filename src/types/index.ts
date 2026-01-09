// Common Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  message: string;
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  tenant_id?: number;
  branch_id?: string;
  role?: string;
  created_at: string;
  updated_at: string;
}

export interface Account {
  id: string;
  code: string;
  name: string;
  type: string;
  parent_id?: string;
  account_type_id?: string;
  balance: number;
  is_active: boolean;
  description?: string;
  is_cash_flow?: boolean;
  cash_flow_type?: string;
  opening_balance?: number;
}

export interface Journal {
  id: string;
  journal_number: string;
  transaction_date: string;
  description: string;
  reference?: string;
  status: 'draft' | 'posted' | 'void';
  type: string;
  total_debit: number;
  total_credit: number;
  entries?: JournalEntry[];
  created_at: string;
  updated_at: string;
}

export interface JournalEntry {
  id?: string;
  journal_id?: string;
  account_id: string;
  account?: Account;
  description?: string;
  debit: number;
  credit: number;
  contact_id?: string;
  department_id?: string;
  project_id?: string;
}

export interface Contact {
  id: string;
  code: string;
  name: string;
  type: 'customer' | 'supplier' | 'both';
  email?: string;
  phone?: string;
  address?: string;
  is_active: boolean;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  invoice_date: string;
  due_date: string;
  contact_id: string;
  contact?: Contact;
  subtotal: number;
  tax_amount: number;
  discount_amount: number;
  total_amount: number;
  paid_amount: number;
  balance_due: number;
  status: 'draft' | 'sent' | 'paid' | 'partial' | 'overdue' | 'cancelled';
  items?: InvoiceItem[];
}

export interface InvoiceItem {
  id?: string;
  invoice_id?: string;
  description: string;
  quantity: number;
  unit_price: number;
  tax_rate: number;
  discount_rate: number;
  amount: number;
}

export interface Branch {
  id: string;
  code: string;
  name: string;
  address?: string;
  phone?: string;
  is_active: boolean;
}

export interface Department {
  id: string;
  code: string;
  name: string;
  parent_id?: string;
  is_active: boolean;
}

export interface Project {
  id: string;
  code: string;
  name: string;
  start_date?: string;
  end_date?: string;
  status: 'active' | 'completed' | 'cancelled';
  budget?: number;
}
