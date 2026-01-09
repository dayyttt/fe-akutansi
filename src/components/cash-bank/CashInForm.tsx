import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useCashBankAccounts, useUnpaidInvoices } from '@/hooks';
import { CASH_IN_REFERENCE_TYPES } from '@/utils/referenceTypes';
import type { Account } from '@/types';
import { ICON_STROKE } from '@/utils/constants';

interface CashInFormProps {
  initialData?: any;
  accounts: Account[];
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function CashInForm({
  initialData,
  accounts,
  onSubmit,
  onCancel,
  isLoading = false,
}: CashInFormProps) {
  // Fetch cash/bank accounts from dedicated API
  const { data: cashBankAccountsData } = useCashBankAccounts();
  const [formData, setFormData] = useState({
    transaction_date: new Date().toISOString().split('T')[0],
    cash_account_id: '',
    contra_account_id: '',
    amount: 0,
    description: '',
    reference: '',
    reference_type: 'manual',
  });
  const [amountDisplay, setAmountDisplay] = useState('');
  const [showInvoiceList, setShowInvoiceList] = useState(false);
  const [invoiceSearch, setInvoiceSearch] = useState('');
  
  // Fetch unpaid invoices when invoice picker is shown
  const { data: invoicesData, isLoading: isLoadingInvoices } = useUnpaidInvoices(
    showInvoiceList ? invoiceSearch : undefined
  );

  useEffect(() => {
    if (initialData) {
      const cashEntry = initialData.entries?.find((e: any) => e.debit > 0);
      const contraEntry = initialData.entries?.find((e: any) => e.credit > 0);
      
      setFormData({
        transaction_date: initialData.transaction_date?.split('T')[0] || new Date().toISOString().split('T')[0],
        cash_account_id: cashEntry?.account_id || '',
        contra_account_id: contraEntry?.account_id || '',
        amount: cashEntry?.debit || 0,
        description: initialData.description || '',
        reference: initialData.reference || '',
        reference_type: 'manual',
      });
      
      if (cashEntry?.debit > 0) {
        setAmountDisplay(cashEntry.debit.toLocaleString('id-ID'));
      }
    }
  }, [initialData]);

  // Cash/Bank accounts dari API dedicated
  const cashBankAccounts = Array.isArray(cashBankAccountsData) 
    ? cashBankAccountsData 
    : ((cashBankAccountsData as any)?.data || []);
  
  // Contra accounts: semua akun kecuali kas/bank
  const contraAccounts = accounts.filter(a => 
    !a.code?.startsWith('1-11') && !a.code?.startsWith('1-12')
  );

  const handleAmountChange = (value: string) => {
    const cleanValue = value.replace(/[^\d]/g, '');
    
    if (cleanValue === '') {
      setAmountDisplay('');
      setFormData({ ...formData, amount: 0 });
    } else {
      const numericValue = parseFloat(cleanValue);
      setAmountDisplay(numericValue.toLocaleString('id-ID'));
      setFormData({ ...formData, amount: numericValue });
    }
  };

  const handleAmountFocus = () => {
    if (formData.amount === 0) {
      setAmountDisplay('');
    }
  };

  const handleAmountBlur = () => {
    if (formData.amount > 0) {
      setAmountDisplay(formData.amount.toLocaleString('id-ID'));
    } else {
      setAmountDisplay('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.amount <= 0) {
      alert('Jumlah harus lebih dari 0');
      return;
    }
    
    onSubmit(formData);
  };

  const handleSelectInvoice = (invoice: any) => {
    // Auto-fill form dari invoice
    const piutangAccount = contraAccounts.find(a => a.name?.toLowerCase().includes('piutang'));
    
    const customerName = invoice.contact?.company_name || invoice.contact?.name || 'Customer';
    
    setFormData({
      ...formData,
      reference: invoice.invoice_number,
      amount: invoice.balance_due,
      description: `Pembayaran ${invoice.invoice_number} - ${customerName}`,
      contra_account_id: piutangAccount?.id || '',
    });
    setAmountDisplay(invoice.balance_due.toLocaleString('id-ID'));
    setShowInvoiceList(false);
    setInvoiceSearch('');
  };

  const selectedRefType = CASH_IN_REFERENCE_TYPES.find(rt => rt.value === formData.reference_type);
  const SelectedIcon = selectedRefType?.Icon || CASH_IN_REFERENCE_TYPES[5].Icon; // Default to Edit3

  const invoices = invoicesData || [];
  const filteredInvoices = invoices.filter(inv => 
    inv.invoice_number.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
    inv.contact?.name?.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
    inv.contact?.company_name?.toLowerCase().includes(invoiceSearch.toLowerCase())
  );

  const showInvoicePicker = formData.reference_type === 'invoice';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Tanggal Transaksi
          </label>
          <input
            type="date"
            value={formData.transaction_date}
            onChange={(e) => setFormData({ ...formData, transaction_date: e.target.value })}
            className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Sumber Referensi
          </label>
          <div className="relative">
            <SelectedIcon 
              size={18} 
              strokeWidth={ICON_STROKE}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-500 pointer-events-none"
            />
            <select
              value={formData.reference_type}
              onChange={(e) => setFormData({ ...formData, reference_type: e.target.value, reference: '' })}
              className="w-full pl-12 pr-10 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer bg-white hover:border-emerald-400 transition-all"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em 1.5em',
              }}
            >
              {CASH_IN_REFERENCE_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-navy-700 mb-2">
          No. Referensi {formData.reference_type === 'manual' && <span className="text-navy-400 font-normal">(Opsional)</span>}
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <SelectedIcon 
              size={18} 
              strokeWidth={ICON_STROKE}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-500 pointer-events-none"
            />
            <input
              type="text"
              value={formData.reference}
              onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
              className="w-full pl-12 pr-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all hover:border-emerald-400"
              placeholder={selectedRefType?.placeholder}
              required={formData.reference_type !== 'manual'}
            />
          </div>
          {showInvoicePicker && (
            <Button
              type="button"
              variant="ghost"
              icon={<Search size={18} strokeWidth={ICON_STROKE} />}
              onClick={() => setShowInvoiceList(!showInvoiceList)}
            >
              Pilih
            </Button>
          )}
        </div>
        
        {/* Invoice List Dropdown */}
        {showInvoicePicker && showInvoiceList && (
          <div className="mt-2 border border-navy-200 rounded-lg bg-white shadow-lg p-3 max-h-64 overflow-y-auto">
            <input
              type="text"
              value={invoiceSearch}
              onChange={(e) => setInvoiceSearch(e.target.value)}
              placeholder="Cari invoice..."
              className="w-full px-3 py-2 border border-navy-200 rounded-lg text-sm mb-2 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <div className="space-y-1">
              {isLoadingInvoices ? (
                <p className="text-sm text-navy-500 text-center py-4">Memuat invoice...</p>
              ) : filteredInvoices.length === 0 ? (
                <p className="text-sm text-navy-500 text-center py-4">Tidak ada invoice ditemukan</p>
              ) : (
                filteredInvoices.map((invoice) => (
                  <button
                    key={invoice.id}
                    type="button"
                    onClick={() => handleSelectInvoice(invoice)}
                    className="w-full text-left px-3 py-2 hover:bg-emerald-50 rounded-lg transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-navy-900">{invoice.invoice_number}</p>
                        <p className="text-xs text-navy-600">
                          {invoice.contact?.company_name || invoice.contact?.name}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-emerald-600">
                          Rp {invoice.balance_due.toLocaleString('id-ID')}
                        </p>
                        <p className="text-xs text-navy-500">Sisa tagihan</p>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
        
        <p className="text-xs text-navy-500 mt-1.5">
          {selectedRefType?.description || 'Pilih sumber referensi'}
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-navy-700 mb-2">
          Akun Kas/Bank <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.cash_account_id}
          onChange={(e) => setFormData({ ...formData, cash_account_id: e.target.value })}
          className="w-full px-4 pr-10 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer bg-white hover:border-emerald-400 transition-all"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
            backgroundPosition: 'right 0.5rem center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '1.5em 1.5em',
          }}
          required
        >
          <option value="">Pilih akun kas/bank</option>
          {cashBankAccounts.map((account: Account) => (
            <option key={account.id} value={account.id}>
              {account.code} - {account.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-navy-500 mt-1.5">Akun yang akan bertambah saldonya</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-navy-700 mb-2">
          Dari Akun <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.contra_account_id}
          onChange={(e) => setFormData({ ...formData, contra_account_id: e.target.value })}
          className="w-full px-4 pr-10 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent appearance-none cursor-pointer bg-white hover:border-emerald-400 transition-all"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
            backgroundPosition: 'right 0.5rem center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '1.5em 1.5em',
          }}
          required
        >
          <option value="">Pilih sumber penerimaan</option>
          {contraAccounts.map((account: Account) => (
            <option key={account.id} value={account.id}>
              {account.code} - {account.name}
            </option>
          ))}
        </select>
        <p className="text-xs text-navy-500 mt-1.5">Contoh: Pendapatan Jasa, Piutang Usaha, Modal, dll</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-navy-700 mb-2">
          Jumlah <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-500 font-medium">Rp</span>
          <input
            type="text"
            value={amountDisplay}
            onChange={(e) => handleAmountChange(e.target.value)}
            onFocus={handleAmountFocus}
            onBlur={handleAmountBlur}
            className="w-full pl-12 pr-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-right text-lg font-bold transition-all hover:border-emerald-400"
            placeholder="0"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-navy-700 mb-2">
          Deskripsi <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all hover:border-emerald-400"
          rows={3}
          placeholder="Contoh: Terima pembayaran dari customer PT ABC"
          required
        />
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-navy-100">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit" variant="success" loading={isLoading}>
          Simpan
        </Button>
      </div>
    </form>
  );
}
