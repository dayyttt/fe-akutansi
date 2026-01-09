import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/axios';
import { Plus, Search, BookOpen, List, GitBranch, Edit2, Trash2, Download, Sparkles, Eye, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';
import { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { AccountTree, AccountForm } from '@/components/accounts';
import { useTranslation } from 'react-i18next';
import type { Account } from '@/types';

const ICON_STROKE = 1.5; // Phosphor-style stroke weight

type ViewMode = 'tree' | 'table';

const CHART_COLORS = ['#10b981', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'];

export default function Accounts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('tree');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [viewingAccount, setViewingAccount] = useState<Account | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const { data: response, isLoading, error } = useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      const response = await api.get('/accounts?all=1');
      return response.data;
    },
  });

  // Fetch account types
  const { data: typesResponse } = useQuery({
    queryKey: ['account-types'],
    queryFn: async () => {
      const response = await api.get('/accounts/types');
      return response.data;
    },
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post('/accounts', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      setIsModalOpen(false);
      alert('Akun berhasil dibuat');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Gagal membuat akun');
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await api.put(`/accounts/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      setIsModalOpen(false);
      setEditingAccount(null);
      alert('Akun berhasil diupdate');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Gagal update akun');
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await api.delete(`/accounts/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      alert('Akun berhasil dihapus');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Gagal menghapus akun');
    },
  });

  // Initialize default COA mutation
  const initializeMutation = useMutation({
    mutationFn: async () => {
      const response = await api.post('/accounts/initialize');
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      alert('COA default berhasil dibuat! Silakan refresh halaman.');
    },
    onError: (error: any) => {
      alert(error.response?.data?.message || 'Gagal membuat COA default');
    },
  });

  // Handle different response formats
  const accounts = Array.isArray(response) ? response : (response?.data || []);
  const accountTypes = Array.isArray(typesResponse) ? typesResponse : (typesResponse?.data || []);

  const filteredAccounts = accounts.filter((account: any) =>
    account.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.code?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate chart data
  const accountTypeDistribution = useMemo(() => {
    const typeCount: Record<string, number> = {};
    accounts.forEach((acc: any) => {
      const typeName = acc.account_type?.name || 'Lainnya';
      typeCount[typeName] = (typeCount[typeName] || 0) + 1;
    });
    return Object.entries(typeCount).map(([name, value]) => ({ name, value }));
  }, [accounts]);

  const topAccountsByBalance = useMemo(() => {
    const accountsWithBalance = [...accounts]
      .filter((acc: any) => Math.abs(acc.balance || 0) > 0)
      .sort((a: any, b: any) => Math.abs(b.balance || 0) - Math.abs(a.balance || 0))
      .slice(0, 10)
      .map((acc: any) => ({
        name: acc.code,
        balance: Math.abs(acc.balance || 0),
        fullName: acc.name
      }));
    
    // If no accounts with balance, return empty array
    return accountsWithBalance.length > 0 ? accountsWithBalance : [];
  }, [accounts]);

  const handleEdit = (account: Account) => {
    setEditingAccount(account);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Yakin ingin menghapus akun "${name}"?\n\nAkun yang sudah digunakan dalam transaksi tidak dapat dihapus.`)) {
      deleteMutation.mutate(id);
    }
  };

  const handleSubmit = (data: any) => {
    // Validate code uniqueness for new accounts
    if (!editingAccount) {
      const codeExists = accounts.some((acc: any) => 
        acc.code.toUpperCase() === data.code.toUpperCase()
      );
      if (codeExists) {
        alert(`Kode akun "${data.code}" sudah digunakan. Silakan gunakan kode yang berbeda.`);
        return;
      }
    }

    // Validate cash flow type if is_cash_flow is true
    if (data.is_cash_flow && !data.cash_flow_type) {
      alert('Tipe Arus Kas wajib diisi jika akun termasuk dalam Laporan Arus Kas.');
      return;
    }

    // Clean up data
    const submitData = {
      ...data,
      parent_id: data.parent_id || null,
      description: data.description || null,
      cash_flow_type: data.is_cash_flow ? data.cash_flow_type : null,
    };

    if (editingAccount) {
      updateMutation.mutate({ id: editingAccount.id, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAccount(null);
  };

  const handleViewDetail = (account: Account) => {
    setViewingAccount(account);
    setIsDetailModalOpen(true);
  };

  const handleInitializeDefault = () => {
    if (accounts.length > 0) {
      if (!confirm('Anda sudah memiliki akun. Yakin ingin menambahkan COA default?\n\nIni akan menambahkan akun-akun standar Indonesia ke COA Anda.')) {
        return;
      }
    }
    initializeMutation.mutate();
  };

  const handleExportToExcel = () => {
    // Convert accounts to CSV format
    const headers = ['Kode', 'Nama Akun', 'Tipe', 'Parent', 'Saldo', 'Status', 'Cash Flow', 'Deskripsi'];
    const rows = accounts.map((acc: any) => [
      acc.code,
      acc.name,
      acc.account_type?.name || '',
      acc.parent?.name || '-',
      acc.balance || 0,
      acc.is_active ? 'Aktif' : 'Tidak Aktif',
      acc.is_cash_flow ? acc.cash_flow_type : '-',
      acc.description || '-'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row: any[]) => row.map((cell: any) => `"${cell}"`).join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `COA_Export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
            <BookOpen size={32} className="text-emerald-600" strokeWidth={ICON_STROKE} />
            {t('accounts.title')}
          </h1>
          <p className="text-navy-600 mt-1">{t('accounts.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          {accounts.length === 0 && (
            <Button 
              variant="primary" 
              icon={<Sparkles size={18} strokeWidth={ICON_STROKE} />}
              onClick={handleInitializeDefault}
              loading={initializeMutation.isPending}
            >
              Setup COA Default
            </Button>
          )}
          {accounts.length > 0 && (
            <Button 
              variant="ghost" 
              icon={<Download size={18} strokeWidth={ICON_STROKE} />}
              onClick={handleExportToExcel}
            >
              Export Excel
            </Button>
          )}
          <Button 
            variant="success" 
            icon={<Plus size={18} strokeWidth={ICON_STROKE} />}
            onClick={() => setIsModalOpen(true)}
          >
            {t('accounts.addAccount')}
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      {!isLoading && !error && accounts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-navy-100 p-5">
            <p className="text-sm text-navy-600 mb-1">{t('accounts.totalAccounts')}</p>
            <p className="text-2xl font-bold text-navy-900">{accounts.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-navy-100 p-5">
            <p className="text-sm text-navy-600 mb-1">{t('accounts.filteredResults')}</p>
            <p className="text-2xl font-bold text-navy-900">{filteredAccounts.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-navy-100 p-5">
            <p className="text-sm text-navy-600 mb-1">{t('accounts.accountTypes')}</p>
            <p className="text-2xl font-bold text-navy-900">
              {new Set(accounts.map((a: any) => a.account_type?.name).filter(Boolean)).size}
            </p>
          </div>
        </div>
      )}

      {/* Search & View Toggle Card */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden">
        {/* Search Bar & View Toggle */}
        <div className="p-6 border-b border-navy-100">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400" size={20} strokeWidth={ICON_STROKE} />
              <input
                type="text"
                placeholder={t('accounts.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-navy-50 rounded-xl p-1">
              <button
                onClick={() => setViewMode('tree')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  viewMode === 'tree'
                    ? 'bg-white text-emerald-600 shadow-sm font-semibold'
                    : 'text-navy-600 hover:text-navy-900'
                }`}
              >
                <GitBranch size={18} strokeWidth={ICON_STROKE} />
                <span className="text-sm">Tree</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-emerald-600 shadow-sm font-semibold'
                    : 'text-navy-600 hover:text-navy-900'
                }`}
              >
                <List size={18} strokeWidth={ICON_STROKE} />
                <span className="text-sm">Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content - Tree or Table View */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-navy-200 border-t-emerald-600"></div>
            <p className="mt-4 text-navy-600 font-medium">{t('accounts.loadingAccounts')}</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-navy-600 font-medium">{t('accounts.failedToLoad')}</p>
            <p className="text-navy-500 text-sm mt-1">{t('accounts.tryAgain')}</p>
          </div>
        ) : filteredAccounts.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-100 rounded-full mb-4">
              <BookOpen size={32} className="text-navy-400" strokeWidth={ICON_STROKE} />
            </div>
            <p className="text-navy-600 font-medium">{t('accounts.noAccountsFound')}</p>
            <p className="text-navy-500 text-sm mt-1">{t('accounts.noAccountsDesc')}</p>
          </div>
        ) : viewMode === 'tree' ? (
          <div className="p-6">
            <AccountTree 
              accounts={filteredAccounts}
              onSelectAccount={handleViewDetail}
              onEditAccount={handleEdit}
              onDeleteAccount={(account) => handleDelete(account.id, account.name)}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-navy-50 border-b border-navy-100">
                <tr>
                  <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('accounts.code')}</th>
                  <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('accounts.accountName')}</th>
                  <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('accounts.type')}</th>
                  <th className="text-right py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('accounts.balance')}</th>
                  <th className="text-center py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('accounts.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredAccounts.map((account: any, index: number) => (
                  <tr 
                    key={account.id} 
                    className={`border-b border-navy-50 hover:bg-navy-50/50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-navy-50/30'
                    }`}
                  >
                    <td className="py-4 px-6">
                      <span className="font-mono text-sm font-semibold text-navy-900">{account.code}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm font-medium text-navy-900">{account.name}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                        {account.account_type?.name || 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className="text-sm font-bold text-navy-900">
                        Rp {(account.balance || 0).toLocaleString('id-ID')}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Button 
                          variant="ghost" 
                          icon={<Eye size={16} strokeWidth={ICON_STROKE} />}
                          onClick={() => handleViewDetail(account)}
                        >
                          Detail
                        </Button>
                        <Button 
                          variant="ghost" 
                          icon={<Edit2 size={16} strokeWidth={ICON_STROKE} />}
                          onClick={() => handleEdit(account)}
                        >
                          {t('common.edit')}
                        </Button>
                        <button
                          type="button"
                          onClick={() => handleDelete(account.id, account.name)}
                          disabled={deleteMutation.isPending}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title={t('common.delete')}
                        >
                          <Trash2 size={16} strokeWidth={ICON_STROKE} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Charts Section */}
      {!isLoading && !error && accounts.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Account Distribution by Type - Pie Chart */}
          <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <PieChartIcon size={20} className="text-emerald-600" strokeWidth={ICON_STROKE} />
                Distribusi Akun per Tipe
              </h2>
              <p className="text-sm text-navy-600 mt-1">Jumlah akun berdasarkan tipe akun</p>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={accountTypeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={{ stroke: '#64748b', strokeWidth: 1 }}
                >
                  {accountTypeDistribution.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    fontSize: '13px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number | undefined) => [`${value || 0} akun`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-6 space-y-2">
              {accountTypeDistribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 px-3 bg-navy-50/50 rounded-lg hover:bg-navy-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}></div>
                    <span className="text-sm font-medium text-navy-700">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-navy-900">{item.value} akun</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Accounts by Balance - Bar Chart */}
          <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <BarChart3 size={20} className="text-emerald-600" strokeWidth={ICON_STROKE} />
                Top 10 Akun - Saldo Tertinggi
              </h2>
              <p className="text-sm text-navy-600 mt-1">Akun dengan saldo terbesar</p>
            </div>
            {topAccountsByBalance.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={topAccountsByBalance} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis 
                    type="number" 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    stroke="#cbd5e1"
                    tickFormatter={(value) => {
                      if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                      if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                      return value.toString();
                    }}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    stroke="#cbd5e1"
                    width={100}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      fontSize: '13px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    formatter={(value: number | undefined, _name: string | undefined, props: any) => [
                      `Rp ${(value || 0).toLocaleString('id-ID')}`,
                      props.payload.fullName
                    ]}
                  />
                  <Bar dataKey="balance" fill="#10b981" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex flex-col items-center justify-center h-[280px] text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-100 rounded-full mb-4">
                  <BarChart3 size={32} className="text-navy-400" strokeWidth={ICON_STROKE} />
                </div>
                <p className="text-navy-600 font-medium">Belum ada data saldo</p>
                <p className="text-navy-500 text-sm mt-1">Akun dengan saldo akan muncul di sini</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create/Edit Account Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingAccount ? 'Edit Akun' : 'Tambah Akun Baru'}
        size="lg"
      >
        <AccountForm
          initialData={editingAccount || undefined}
          accounts={accounts}
          accountTypes={accountTypes}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={editingAccount ? updateMutation.isPending : createMutation.isPending}
        />
      </Modal>

      {/* Account Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setViewingAccount(null);
        }}
        title="Detail Akun"
        size="lg"
      >
        {viewingAccount && (
          <div className="space-y-6">
            {/* Account Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Kode Akun</label>
                <p className="text-base font-mono font-bold text-navy-900">{viewingAccount.code}</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Nama Akun</label>
                <p className="text-base font-bold text-navy-900">{viewingAccount.name}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Tipe Akun</label>
                <span className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold">
                  {(viewingAccount as any).account_type?.name || (viewingAccount as any).type || 'N/A'}
                </span>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Status</label>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                  viewingAccount.is_active 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {viewingAccount.is_active ? 'Aktif' : 'Tidak Aktif'}
                </span>
              </div>
            </div>

            {/* Balance */}
            <div className="bg-gradient-to-br from-emerald-50 to-transparent rounded-xl p-6 border border-emerald-100">
              <label className="block text-sm font-semibold text-navy-700 mb-2">Saldo Saat Ini</label>
              <p className="text-3xl font-bold text-navy-900">
                Rp {(viewingAccount.balance || 0).toLocaleString('id-ID')}
              </p>
            </div>

            {/* Parent Account */}
            {viewingAccount.parent_id && (
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Parent Account</label>
                <p className="text-base text-navy-900">
                  {accounts.find((a: any) => a.id === viewingAccount.parent_id)?.name || '-'}
                </p>
              </div>
            )}

            {/* Cash Flow */}
            {viewingAccount.is_cash_flow && (
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Arus Kas</label>
                <p className="text-base text-navy-900">
                  {viewingAccount.cash_flow_type === 'operating' && 'Aktivitas Operasi'}
                  {viewingAccount.cash_flow_type === 'investing' && 'Aktivitas Investasi'}
                  {viewingAccount.cash_flow_type === 'financing' && 'Aktivitas Pendanaan'}
                </p>
              </div>
            )}

            {/* Description */}
            {viewingAccount.description && (
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1">Deskripsi</label>
                <p className="text-base text-navy-600">{viewingAccount.description}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-navy-100">
              <Button 
                variant="ghost" 
                onClick={() => setIsDetailModalOpen(false)}
              >
                Tutup
              </Button>
              <Button 
                variant="primary" 
                icon={<Edit2 size={16} strokeWidth={ICON_STROKE} />}
                onClick={() => {
                  setIsDetailModalOpen(false);
                  handleEdit(viewingAccount);
                }}
              >
                Edit Akun
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
