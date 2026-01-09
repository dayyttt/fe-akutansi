import { useState, useEffect } from 'react';
import { Plus, Trash2, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/ui/Button';
import type { JournalFormData, JournalLineFormData } from '@/types/form';
import type { Account } from '@/types';
import { ICON_STROKE } from '@/utils/constants';

interface JournalFormProps {
  initialData?: JournalFormData;
  accounts: Account[];
  onSubmit: (data: JournalFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function JournalForm({
  initialData,
  accounts,
  onSubmit,
  onCancel,
  isLoading = false,
}: JournalFormProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<JournalFormData>(
    initialData || {
      transaction_date: new Date().toISOString().split('T')[0],
      description: '',
      lines: [
        { account_id: '', debit: 0, credit: 0, description: '' },
        { account_id: '', debit: 0, credit: 0, description: '' },
      ],
    }
  );
  const [lineDisplays, setLineDisplays] = useState<{ debit: string; credit: string }[]>([
    { debit: '', credit: '' },
    { debit: '', credit: '' },
  ]);

  useEffect(() => {
    if (initialData) {
      // Normalize date format to YYYY-MM-DD for HTML5 date input
      const normalizedDate = initialData.transaction_date?.includes('T') 
        ? initialData.transaction_date.split('T')[0]  // If datetime format
        : initialData.transaction_date;  // If already date format
      
      setFormData({
        ...initialData,
        transaction_date: normalizedDate || new Date().toISOString().split('T')[0],
      });
      
      // Initialize displays from initial data - only show non-zero values
      setLineDisplays(initialData.lines.map(line => ({
        debit: line.debit && line.debit > 0 ? line.debit.toLocaleString('id-ID') : '',
        credit: line.credit && line.credit > 0 ? line.credit.toLocaleString('id-ID') : '',
      })));
    } else {
      // Reset to default when no initialData (create mode)
      setFormData({
        transaction_date: new Date().toISOString().split('T')[0],
        description: '',
        lines: [
          { account_id: '', debit: 0, credit: 0, description: '' },
          { account_id: '', debit: 0, credit: 0, description: '' },
        ],
      });
      setLineDisplays([
        { debit: '', credit: '' },
        { debit: '', credit: '' },
      ]);
    }
  }, [initialData]);

  const addLine = () => {
    setFormData({
      ...formData,
      lines: [...formData.lines, { account_id: '', debit: 0, credit: 0, description: '' }],
    });
    setLineDisplays([...lineDisplays, { debit: '', credit: '' }]);
  };

  const removeLine = (index: number) => {
    if (formData.lines.length > 2) {
      setFormData({
        ...formData,
        lines: formData.lines.filter((_, i) => i !== index),
      });
      setLineDisplays(lineDisplays.filter((_, i) => i !== index));
    }
  };

  const updateLine = (index: number, field: keyof JournalLineFormData, value: any) => {
    const newLines = [...formData.lines];
    newLines[index] = { ...newLines[index], [field]: value };
    setFormData({ ...formData, lines: newLines });
  };

  // Handle amount input with Rupiah formatting
  const handleAmountChange = (index: number, field: 'debit' | 'credit', value: string) => {
    // Remove all non-digit characters
    const cleanValue = value.replace(/[^\d]/g, '');
    
    const newDisplays = [...lineDisplays];
    
    if (cleanValue === '') {
      newDisplays[index][field] = '';
      updateLine(index, field, 0);
    } else {
      const numericValue = parseFloat(cleanValue);
      newDisplays[index][field] = numericValue.toLocaleString('id-ID');
      updateLine(index, field, numericValue);
    }
    
    setLineDisplays(newDisplays);
  };

  const handleAmountFocus = (index: number, field: 'debit' | 'credit') => {
    const newDisplays = [...lineDisplays];
    // Clear display when focused if value is 0
    if (formData.lines[index][field] === 0) {
      newDisplays[index][field] = '';
      setLineDisplays(newDisplays);
    }
  };

  const handleAmountBlur = (index: number, field: 'debit' | 'credit') => {
    const newDisplays = [...lineDisplays];
    const value = formData.lines[index][field];
    // Show formatted value or empty when blurred
    if (value && value > 0) {
      newDisplays[index][field] = value.toLocaleString('id-ID');
    } else {
      newDisplays[index][field] = '';
    }
    setLineDisplays(newDisplays);
  };

  const calculateTotals = () => {
    const totalDebit = formData.lines.reduce((sum, line) => sum + (Number(line.debit) || 0), 0);
    const totalCredit = formData.lines.reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
    return { totalDebit, totalCredit, balanced: totalDebit === totalCredit };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { balanced, totalDebit, totalCredit } = calculateTotals();

    if (totalDebit === 0 && totalCredit === 0) {
      alert('Jurnal harus memiliki minimal satu transaksi dengan nilai > 0');
      return;
    }

    if (!balanced) {
      alert(t('journals.notBalanced'));
      return;
    }

    // Validate each line has either debit or credit (not both, not none)
    const invalidLines = formData.lines.filter(line => {
      const hasDebit = line.debit > 0;
      const hasCredit = line.credit > 0;
      return (hasDebit && hasCredit) || (!hasDebit && !hasCredit);
    });

    if (invalidLines.length > 0) {
      alert('Setiap baris harus memiliki nilai Debit ATAU Credit (tidak boleh keduanya atau kosong).\n\nTips: Gunakan 2 akun berbeda - satu untuk Debit, satu untuk Credit.');
      return;
    }

    // Check for duplicate accounts with both debit and credit
    const accountUsage: Record<string, { hasDebit: boolean; hasCredit: boolean }> = {};
    formData.lines.forEach(line => {
      if (!line.account_id) return;
      
      if (!accountUsage[line.account_id]) {
        accountUsage[line.account_id] = { hasDebit: false, hasCredit: false };
      }
      
      if (line.debit > 0) accountUsage[line.account_id].hasDebit = true;
      if (line.credit > 0) accountUsage[line.account_id].hasCredit = true;
    });

    const duplicateAccounts = Object.entries(accountUsage).filter(
      ([_, usage]) => usage.hasDebit && usage.hasCredit
    );

    if (duplicateAccounts.length > 0) {
      const accountNames = duplicateAccounts.map(([accountId]) => {
        const account = accounts.find(a => a.id === accountId);
        return account ? `${account.code} - ${account.name}` : accountId;
      }).join(', ');
      
      alert(`⚠️ Akun yang sama tidak boleh muncul di Debit DAN Credit:\n\n${accountNames}\n\nGunakan akun yang berbeda untuk Debit dan Credit.`);
      return;
    }

    onSubmit(formData);
  };

  const { totalDebit, totalCredit, balanced } = calculateTotals();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            {t('journals.transactionDate')}
          </label>
          <input
            type="date"
            value={formData.transaction_date}
            onChange={(e) => setFormData({ ...formData, transaction_date: e.target.value })}
            className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            {t('journals.description')}
          </label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            placeholder="Journal description"
            required
          />
        </div>
      </div>

      {/* Journal Lines */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-2">
              <label className="block text-sm font-semibold text-navy-700">Baris Jurnal</label>
              <div className="group relative">
                <Info size={16} className="text-navy-400 cursor-help" strokeWidth={ICON_STROKE} />
                <div className="absolute left-0 top-6 w-80 bg-navy-900 text-white text-xs rounded-lg p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 shadow-xl">
                  <p className="font-bold mb-2">📚 Prinsip Double-Entry Bookkeeping:</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Minimal 2 baris dengan <strong>akun berbeda</strong></li>
                    <li>Total Debit = Total Credit (harus seimbang)</li>
                    <li>Setiap baris: isi Debit ATAU Credit (tidak keduanya)</li>
                    <li>Satu akun tidak boleh muncul di Debit DAN Credit</li>
                  </ul>
                  <p className="mt-2 text-emerald-300">💡 Contoh: Beli perlengkapan tunai</p>
                  <p className="text-xs mt-1">• Beban Perlengkapan (Debit)</p>
                  <p className="text-xs">• Kas (Credit)</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-navy-500 mt-0.5">
              Minimal 2 baris dengan <strong>akun berbeda</strong>. Total Debit = Total Credit.
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            icon={<Plus size={16} strokeWidth={ICON_STROKE} />}
            onClick={addLine}
          >
            {t('journals.addLine')}
          </Button>
        </div>

        {/* Column Headers */}
        <div className="grid grid-cols-12 gap-3 px-4 pb-2 text-xs font-bold text-navy-600 uppercase tracking-wider">
          <div className="col-span-4">Akun</div>
          <div className="col-span-3 text-right">Debit</div>
          <div className="col-span-3 text-right">Credit</div>
          <div className="col-span-2"></div>
        </div>

        <div className="space-y-3">
          {formData.lines.map((line, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-3 items-start p-4 bg-navy-50/50 rounded-lg"
            >
              <div className="col-span-4">
                <select
                  value={line.account_id}
                  onChange={(e) => updateLine(index, 'account_id', e.target.value)}
                  className="w-full px-3 py-2 border border-navy-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                >
                  <option value="">{t('journals.selectAccount')}</option>
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.code} - {account.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-3">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-500 text-xs font-medium">Rp</span>
                  <input
                    type="text"
                    value={lineDisplays[index]?.debit || ''}
                    onChange={(e) => handleAmountChange(index, 'debit', e.target.value)}
                    onFocus={() => handleAmountFocus(index, 'debit')}
                    onBlur={() => handleAmountBlur(index, 'debit')}
                    className={`w-full pl-9 pr-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-right ${
                      line.debit > 0 && line.credit > 0 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-navy-200'
                    }`}
                    placeholder="0"
                    title="Isi Debit ATAU Credit (tidak boleh keduanya)"
                  />
                </div>
                {/* Warning if both filled */}
                {line.debit > 0 && line.credit > 0 && (
                  <p className="text-xs text-red-600 mt-1 font-bold">⚠️ Hanya isi salah satu!</p>
                )}
              </div>
              <div className="col-span-3">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-500 text-xs font-medium">Rp</span>
                  <input
                    type="text"
                    value={lineDisplays[index]?.credit || ''}
                    onChange={(e) => handleAmountChange(index, 'credit', e.target.value)}
                    onFocus={() => handleAmountFocus(index, 'credit')}
                    onBlur={() => handleAmountBlur(index, 'credit')}
                    className={`w-full pl-9 pr-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-right ${
                      line.debit > 0 && line.credit > 0 
                        ? 'border-red-500 bg-red-50' 
                        : 'border-navy-200'
                    }`}
                    placeholder="0"
                    title="Isi Debit ATAU Credit (tidak boleh keduanya)"
                  />
                </div>
                {/* Warning if both filled */}
                {line.debit > 0 && line.credit > 0 && (
                  <p className="text-xs text-red-600 mt-1 font-bold">⚠️ Hanya isi salah satu!</p>
                )}
              </div>
              <div className="col-span-2 flex items-center justify-end">
                {formData.lines.length > 2 ? (
                  <button
                    type="button"
                    onClick={() => removeLine(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Hapus baris"
                  >
                    <Trash2 size={18} strokeWidth={ICON_STROKE} />
                  </button>
                ) : (
                  <div 
                    className="p-2 text-navy-300 cursor-not-allowed" 
                    title="Minimal 2 baris diperlukan untuk double-entry bookkeeping"
                  >
                    <Trash2 size={18} strokeWidth={ICON_STROKE} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Balance Check */}
      <div
        className={`p-4 rounded-lg border-2 ${
          balanced ? 'bg-emerald-50 border-emerald-300' : 'bg-red-50 border-red-300'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-navy-900">{t('journals.balanceCheck')}</p>
              {balanced ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {t('journals.balanced')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {t('journals.notBalanced')}
                </span>
              )}
            </div>
            <p className="text-xs text-navy-600 mt-1">
              {balanced 
                ? 'Jurnal sudah seimbang dan siap disimpan' 
                : 'Total Debit harus sama dengan Total Credit'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-navy-700 font-medium">
              Total Debit: <span className="font-bold text-navy-900">Rp {totalDebit.toLocaleString('id-ID')}</span>
            </p>
            <p className="text-sm text-navy-700 font-medium">
              Total Credit: <span className="font-bold text-navy-900">Rp {totalCredit.toLocaleString('id-ID')}</span>
            </p>
            {!balanced && (
              <p className="text-sm font-bold text-red-600 mt-1">
                {t('journals.difference')}: Rp {Math.abs(totalDebit - totalCredit).toLocaleString('id-ID')}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
        <Button type="submit" variant="success" loading={isLoading} disabled={!balanced}>
          {t('common.save')}
        </Button>
      </div>
    </form>
  );
}
