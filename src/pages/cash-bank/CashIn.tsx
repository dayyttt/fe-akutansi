import { useState } from 'react';
import { Plus, Search, TrendingUp, Filter } from 'lucide-react';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { CashInForm, CashBankTable } from '@/components/cash-bank';
import {
  useCashIn,
  useAccounts,
  useCreateCashIn,
  useUpdateCashBank,
  useDeleteCashBank,
  usePostCashBank,
  useVoidCashBank,
} from '@/hooks';
import type { Journal } from '@/types';

const ICON_STROKE = 1.5;

export default function CashIn() {
  // const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Journal | null>(null);

  // Fetch data
  const { data: transactionsData, isLoading, error } = useCashIn();
  const { data: accountsData } = useAccounts();

  // Mutations
  const createMutation = useCreateCashIn();
  const updateMutation = useUpdateCashBank();
  const deleteMutation = useDeleteCashBank();
  const postMutation = usePostCashBank();
  const voidMutation = useVoidCashBank();

  const transactions = Array.isArray(transactionsData) ? transactionsData : ((transactionsData as any)?.data || []);
  const accounts = Array.isArray(accountsData) ? accountsData : ((accountsData as any)?.data || []);

  const filteredTransactions = transactions.filter((transaction: Journal) =>
    transaction.journal_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (transaction: Journal) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus transaksi ini?')) {
      deleteMutation.mutate(id);
    }
  };

  const handlePost = (id: string) => {
    if (confirm('Yakin ingin posting transaksi ini? Setelah diposting tidak dapat diedit.')) {
      postMutation.mutate(id);
    }
  };

  const handleVoid = (id: string) => {
    if (confirm('Yakin ingin membatalkan transaksi ini?')) {
      voidMutation.mutate({ id });
    }
  };

  const handleSubmit = (data: any) => {
    if (editingTransaction) {
      updateMutation.mutate({ id: editingTransaction.id, data }, {
        onSuccess: () => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        },
      });
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          setIsModalOpen(false);
        },
      });
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const totalAmount = filteredTransactions.reduce((sum: number, t: Journal) => sum + (t.total_debit || 0), 0);
  const postedCount = transactions.filter((t: Journal) => t.status === 'posted').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
            <TrendingUp size={32} className="text-emerald-600" strokeWidth={ICON_STROKE} />
            Kas Masuk
          </h1>
          <p className="text-navy-600 mt-1">Kelola penerimaan kas dan bank</p>
        </div>
        <Button 
          variant="success" 
          icon={<Plus size={18} strokeWidth={ICON_STROKE} />}
          onClick={() => setIsModalOpen(true)}
        >
          Tambah Kas Masuk
        </Button>
      </div>

      {/* Filters & Search Card */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400" size={20} strokeWidth={ICON_STROKE} />
            <input
              type="text"
              placeholder="Cari berdasarkan nomor transaksi atau deskripsi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400" size={20} strokeWidth={ICON_STROKE} />
            <select
              className="w-full pl-12 pr-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-navy-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
            >
              <option value="all">Semua Akun</option>
              <option value="cash">Kas</option>
              <option value="bank">Bank</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-navy-100 p-5">
          <p className="text-sm text-navy-600 mb-1">Total Transaksi</p>
          <p className="text-2xl font-bold text-navy-900">{transactions.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-navy-100 p-5">
          <p className="text-sm text-navy-600 mb-1">Total Kas Masuk</p>
          <p className="text-2xl font-bold text-emerald-600">Rp {totalAmount.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-white rounded-xl border border-navy-100 p-5">
          <p className="text-sm text-navy-600 mb-1">Posted</p>
          <p className="text-2xl font-bold text-navy-900">{postedCount}</p>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-navy-200 border-t-emerald-600"></div>
            <p className="mt-4 text-navy-600 font-medium">Memuat transaksi...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-red-600 font-medium">Gagal memuat transaksi</p>
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-100 rounded-full mb-4">
              <TrendingUp size={32} className="text-navy-400" strokeWidth={ICON_STROKE} />
            </div>
            <p className="text-navy-600 font-medium">Belum ada transaksi kas masuk</p>
            <p className="text-navy-500 text-sm mt-1">Klik tombol "Tambah Kas Masuk" untuk memulai</p>
          </div>
        ) : (
          <CashBankTable
            transactions={filteredTransactions}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPost={handlePost}
            onVoid={handleVoid}
            isPostLoading={postMutation.isPending}
            isVoidLoading={voidMutation.isPending}
            isDeleteLoading={deleteMutation.isPending}
          />
        )}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTransaction ? 'Edit Kas Masuk' : 'Tambah Kas Masuk'}
        size="lg"
      >
        <CashInForm
          initialData={editingTransaction}
          accounts={accounts}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={editingTransaction ? updateMutation.isPending : createMutation.isPending}
        />
      </Modal>
    </div>
  );
}

