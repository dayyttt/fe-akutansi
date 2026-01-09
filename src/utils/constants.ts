// Application constants
export const APP_NAME = 'Toki Toki Accounting';
export const APP_VERSION = '1.0.0';

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER: 'user',
  LANGUAGE: 'language',
  THEME: 'theme',
  TENANT_ID: 'tenant_id',
  BRANCH_ID: 'branch_id',
} as const;

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMM YYYY',
  INPUT: 'YYYY-MM-DD',
  DATETIME: 'DD MMM YYYY HH:mm',
  TIME: 'HH:mm',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 15,
  PAGE_SIZE_OPTIONS: [10, 15, 25, 50, 100],
} as const;

// Account Types
export const ACCOUNT_TYPES = {
  ASSET: 'asset',
  LIABILITY: 'liability',
  EQUITY: 'equity',
  REVENUE: 'revenue',
  EXPENSE: 'expense',
} as const;

// Journal Types
export const JOURNAL_TYPES = {
  GENERAL: 'general',
  SALES: 'sales',
  PURCHASE: 'purchase',
  CASH_RECEIPT: 'cash_receipt',
  CASH_PAYMENT: 'cash_payment',
  ADJUSTMENT: 'adjustment',
  CLOSING: 'closing',
  OPENING: 'opening',
} as const;

// Journal Status
export const JOURNAL_STATUS = {
  DRAFT: 'draft',
  POSTED: 'posted',
  VOIDED: 'voided',
} as const;

// Invoice Status
export const INVOICE_STATUS = {
  DRAFT: 'draft',
  SENT: 'sent',
  PAID: 'paid',
  PARTIAL: 'partial',
  OVERDUE: 'overdue',
  CANCELLED: 'cancelled',
} as const;

// Contact Types
export const CONTACT_TYPES = {
  CUSTOMER: 'customer',
  SUPPLIER: 'supplier',
  BOTH: 'both',
} as const;

// Colors
export const COLORS = {
  PRIMARY: '#10b981', // Emerald Green
  SECONDARY: '#1E293B', // Deep Navy
  SUCCESS: '#10b981',
  WARNING: '#f59e0b', // Amber Gold
  DANGER: '#ef4444',
  INFO: '#3b82f6',
} as const;

// Icon Stroke Width
export const ICON_STROKE = 1.5;

// Query Keys
export const QUERY_KEYS = {
  ACCOUNTS: 'accounts',
  JOURNALS: 'journals',
  CONTACTS: 'contacts',
  INVOICES: 'invoices',
  REPORTS: 'reports',
  BRANCHES: 'branches',
  DEPARTMENTS: 'departments',
  PROJECTS: 'projects',
  USER: 'user',
} as const;
