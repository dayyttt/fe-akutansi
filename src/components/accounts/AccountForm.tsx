import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/ui/Button';
import { CASH_FLOW_TYPES } from '@/utils/cashFlowTypes';
import type { Account } from '@/types';

interface AccountFormProps {
  initialData?: Account;
  accounts: Account[];
  accountTypes: any[];
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function AccountForm({
  initialData,
  accounts,
  accountTypes,
  onSubmit,
  onCancel,
  isLoading = false,
}: AccountFormProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    account_type_id: initialData?.account_type_id || '',
    parent_id: initialData?.parent_id || '',
    code: initialData?.code || '',
    name: initialData?.name || '',
    description: initialData?.description || '',
    is_active: initialData?.is_active ?? true,
    is_cash_flow: initialData?.is_cash_flow ?? false,
    cash_flow_type: initialData?.cash_flow_type || '',
    opening_balance: initialData?.opening_balance || 0,
  });
  const [codeError, setCodeError] = useState<string>('');
  const [balanceDisplay, setBalanceDisplay] = useState<string>('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        account_type_id: initialData.account_type_id || '',
        parent_id: initialData.parent_id || '',
        code: initialData.code || '',
        name: initialData.name || '',
        description: initialData.description || '',
        is_active: initialData.is_active ?? true,
        is_cash_flow: initialData.is_cash_flow ?? false,
        cash_flow_type: initialData.cash_flow_type || '',
        opening_balance: initialData.opening_balance || 0,
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation
    if (!initialData && codeError) {
      alert('Kode akun sudah digunakan. Silakan gunakan kode yang berbeda.');
      return;
    }
    
    if (formData.is_cash_flow && !formData.cash_flow_type) {
      alert('Tipe Arus Kas wajib diisi jika akun termasuk dalam Laporan Arus Kas.');
      return;
    }
    
    onSubmit(formData);
  };

  // Validate code uniqueness
  const handleCodeChange = (value: string) => {
    const upperCode = value.toUpperCase();
    setFormData({ ...formData, code: upperCode });
    
    if (!initialData) {
      const exists = accounts.some((acc: any) => 
        acc.code.toUpperCase() === upperCode
      );
      setCodeError(exists ? 'Kode akun sudah digunakan' : '');
    }
  };

  // Handle balance input with Rupiah formatting
  const handleBalanceChange = (value: string) => {
    // Remove all non-digit characters except minus
    const cleanValue = value.replace(/[^\d-]/g, '');
    
    if (cleanValue === '' || cleanValue === '-') {
      setBalanceDisplay('');
      setFormData({ ...formData, opening_balance: 0 });
      return;
    }

    const numericValue = parseFloat(cleanValue);
    if (!isNaN(numericValue)) {
      setFormData({ ...formData, opening_balance: numericValue });
      // Format with thousand separator
      setBalanceDisplay(numericValue.toLocaleString('id-ID'));
    }
  };

  const handleBalanceFocus = () => {
    // Clear display when focused if value is 0
    if (formData.opening_balance === 0) {
      setBalanceDisplay('');
    }
  };

  const handleBalanceBlur = () => {
    // Show formatted value or empty when blurred
    if (formData.opening_balance !== 0) {
      setBalanceDisplay(formData.opening_balance.toLocaleString('id-ID'));
    } else {
      setBalanceDisplay('');
    }
  };

  // Filter parent accounts (exclude self and children if editing)
  const availableParents = accounts.filter(acc => {
    if (!initialData) return true;
    return acc.id !== initialData.id; // Can't be parent of itself
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Account Type & Parent */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Tipe Akun <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.account_type_id}
            onChange={(e) => setFormData({ ...formData, account_type_id: e.target.value })}
            className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            required
            disabled={!!initialData} // Can't change type after creation
          >
            <option value="">Pilih Tipe Akun</option>
            {accountTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name} ({type.code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Parent Account (Opsional)
          </label>
          <select
            value={formData.parent_id}
            onChange={(e) => setFormData({ ...formData, parent_id: e.target.value })}
            className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">Tidak Ada (Root Level)</option>
            {availableParents.map((account) => (
              <option key={account.id} value={account.id}>
                {account.code} - {account.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Code & Name */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Kode Akun <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.code}
            onChange={(e) => handleCodeChange(e.target.value)}
            className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-mono ${
              codeError ? 'border-red-500' : 'border-navy-200'
            }`}
            placeholder="1-1101"
            required
            disabled={!!initialData} // Can't change code after creation
          />
          {codeError && (
            <p className="text-xs text-red-600 mt-1 font-medium">{codeError}</p>
          )}
          {!codeError && (
            <p className="text-xs text-navy-500 mt-1">Format: X-YYYY (contoh: 1-1101)</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Nama Akun <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            placeholder="Kas Kecil"
            required
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-semibold text-navy-700 mb-2">
          Deskripsi (Opsional)
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          rows={3}
          placeholder="Deskripsi akun..."
        />
      </div>

      {/* Opening Balance (only for new accounts) */}
      {!initialData && (
        <div>
          <label className="block text-sm font-semibold text-navy-700 mb-2">
            Saldo Awal (Opsional)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-500 font-medium">Rp</span>
            <input
              type="text"
              value={balanceDisplay}
              onChange={(e) => handleBalanceChange(e.target.value)}
              onFocus={handleBalanceFocus}
              onBlur={handleBalanceBlur}
              className="w-full pl-12 pr-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="0"
            />
          </div>
          <p className="text-xs text-navy-500 mt-1">Saldo awal akun saat pertama kali dibuat (gunakan minus untuk saldo negatif)</p>
        </div>
      )}

      {/* Cash Flow Settings */}
      <div className="border-t border-navy-100 pt-6">
        <h3 className="text-sm font-bold text-navy-900 mb-4">Pengaturan Arus Kas</h3>
        
        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={formData.is_cash_flow}
              onChange={(e) => setFormData({ ...formData, is_cash_flow: e.target.checked })}
              className="w-4 h-4 text-emerald-600 border-navy-300 rounded focus:ring-emerald-500"
            />
            <span className="text-sm text-navy-700">Termasuk dalam Laporan Arus Kas</span>
          </label>

          {formData.is_cash_flow && (
            <div>
              <label className="block text-sm font-semibold text-navy-700 mb-2">
                Tipe Arus Kas <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.cash_flow_type}
                onChange={(e) => setFormData({ ...formData, cash_flow_type: e.target.value })}
                className="w-full px-4 py-2.5 border border-navy-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                required
              >
                <option value="">Pilih Tipe</option>
                {CASH_FLOW_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Status */}
      <div className="border-t border-navy-100 pt-6">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={formData.is_active}
            onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
            className="w-4 h-4 text-emerald-600 border-navy-300 rounded focus:ring-emerald-500"
          />
          <span className="text-sm text-navy-700">Akun Aktif</span>
        </label>
        <p className="text-xs text-navy-500 mt-1 ml-7">
          Akun yang tidak aktif tidak akan muncul di dropdown transaksi
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-navy-100">
        <Button type="button" variant="ghost" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
        <Button 
          type="submit" 
          variant="success" 
          loading={isLoading}
          disabled={!initialData && !!codeError}
        >
          {t('common.save')}
        </Button>
      </div>
    </form>
  );
}
