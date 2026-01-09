/**
 * Reference Types for Cash & Bank Transactions
 * Digunakan untuk Kas Masuk, Kas Keluar, dan Transfer
 */

import type { LucideIcon } from 'lucide-react';
import { FileText, CreditCard, Receipt, Banknote, FileCheck, Edit3, Package, FileSpreadsheet, Repeat } from 'lucide-react';

export interface ReferenceType {
  value: string;
  label: string;
  placeholder: string;
  description: string;
  Icon: LucideIcon;
}

// Reference types untuk Kas Masuk
export const CASH_IN_REFERENCE_TYPES: ReferenceType[] = [
  {
    value: 'invoice',
    label: 'Invoice Penjualan',
    placeholder: 'INV-001',
    description: 'Nomor invoice yang dibayar customer',
    Icon: FileText,
  },
  {
    value: 'transfer',
    label: 'Transfer Bank',
    placeholder: 'TRF-20240109-001',
    description: 'Nomor/kode unik transfer dari bank',
    Icon: CreditCard,
  },
  {
    value: 'receipt',
    label: 'Kwitansi',
    placeholder: 'KWT-001',
    description: 'Nomor kwitansi penerimaan',
    Icon: Receipt,
  },
  {
    value: 'check',
    label: 'Cek/Giro',
    placeholder: 'CHK-001',
    description: 'Nomor cek atau giro',
    Icon: Banknote,
  },
  {
    value: 'other',
    label: 'Lainnya',
    placeholder: 'REF-001',
    description: 'Nomor referensi dari dokumen lain',
    Icon: FileCheck,
  },
  {
    value: 'manual',
    label: 'Input Manual',
    placeholder: 'Opsional',
    description: 'Bisa dikosongkan jika tidak ada referensi',
    Icon: Edit3,
  },
];

// Reference types untuk Kas Keluar
export const CASH_OUT_REFERENCE_TYPES: ReferenceType[] = [
  {
    value: 'purchase_order',
    label: 'Purchase Order',
    placeholder: 'PO-001',
    description: 'Nomor PO untuk pembelian',
    Icon: Package,
  },
  {
    value: 'invoice',
    label: 'Invoice Pembelian',
    placeholder: 'INV-SUP-001',
    description: 'Nomor invoice dari supplier',
    Icon: FileText,
  },
  {
    value: 'transfer',
    label: 'Transfer Bank',
    placeholder: 'TRF-20240109-001',
    description: 'Nomor transfer ke supplier/vendor',
    Icon: CreditCard,
  },
  {
    value: 'receipt',
    label: 'Kwitansi',
    placeholder: 'KWT-001',
    description: 'Nomor kwitansi pembayaran',
    Icon: Receipt,
  },
  {
    value: 'check',
    label: 'Cek/Giro',
    placeholder: 'CHK-001',
    description: 'Nomor cek atau giro yang diterbitkan',
    Icon: Banknote,
  },
  {
    value: 'bill',
    label: 'Tagihan',
    placeholder: 'BILL-001',
    description: 'Nomor tagihan (listrik, air, dll)',
    Icon: FileSpreadsheet,
  },
  {
    value: 'other',
    label: 'Lainnya',
    placeholder: 'REF-001',
    description: 'Nomor referensi dari dokumen lain',
    Icon: FileCheck,
  },
  {
    value: 'manual',
    label: 'Input Manual',
    placeholder: 'Opsional',
    description: 'Bisa dikosongkan jika tidak ada referensi',
    Icon: Edit3,
  },
];

// Reference types untuk Transfer
export const TRANSFER_REFERENCE_TYPES: ReferenceType[] = [
  {
    value: 'transfer',
    label: 'Transfer Bank',
    placeholder: 'TRF-20240109-001',
    description: 'Nomor referensi transfer antar rekening',
    Icon: CreditCard,
  },
  {
    value: 'internal',
    label: 'Transfer Internal',
    placeholder: 'INT-001',
    description: 'Transfer antar kas/bank internal',
    Icon: Repeat,
  },
  {
    value: 'other',
    label: 'Lainnya',
    placeholder: 'REF-001',
    description: 'Nomor referensi dari dokumen lain',
    Icon: FileCheck,
  },
  {
    value: 'manual',
    label: 'Input Manual',
    placeholder: 'Opsional',
    description: 'Bisa dikosongkan jika tidak ada referensi',
    Icon: Edit3,
  },
];

/**
 * Get reference type by value
 */
export function getReferenceType(
  types: ReferenceType[],
  value: string
): ReferenceType | undefined {
  return types.find((type) => type.value === value);
}

/**
 * Check if reference is required for the selected type
 */
export function isReferenceRequired(referenceType: string): boolean {
  return referenceType !== 'manual';
}
