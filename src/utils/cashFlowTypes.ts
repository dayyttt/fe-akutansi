/**
 * Cash Flow Types for Accounts
 * Tipe arus kas untuk laporan arus kas
 */

export interface CashFlowType {
  value: string;
  label: string;
  description: string;
}

export const CASH_FLOW_TYPES: CashFlowType[] = [
  {
    value: 'operating',
    label: 'Aktivitas Operasi',
    description: 'Arus kas dari kegiatan operasional sehari-hari',
  },
  {
    value: 'investing',
    label: 'Aktivitas Investasi',
    description: 'Arus kas dari pembelian/penjualan aset jangka panjang',
  },
  {
    value: 'financing',
    label: 'Aktivitas Pendanaan',
    description: 'Arus kas dari modal, pinjaman, dan dividen',
  },
];

/**
 * Get cash flow type by value
 */
export function getCashFlowType(value: string): CashFlowType | undefined {
  return CASH_FLOW_TYPES.find((type) => type.value === value);
}
