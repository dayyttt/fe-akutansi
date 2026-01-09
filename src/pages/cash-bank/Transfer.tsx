import { useState } from 'react';
import { Plus, Search, ArrowRightLeft, Filter } from 'lucide-react';
import Button from '@/components/ui/Button';

const ICON_STROKE = 1.5;

export default function Transfer() {
  // const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
            <ArrowRightLeft size={32} className="text-blue-600" strokeWidth={ICON_STROKE} />
            Transfer
          </h1>
          <p className="text-navy-600 mt-1">Kelola transfer antar akun kas dan bank</p>
        </div>
        <Button 
          variant="primary" 
          icon={<Plus size={18} strokeWidth={ICON_STROKE} />}
        >
          Tambah Transfer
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
              <option value="all">Semua Transfer</option>
              <option value="cash-to-bank">Kas ke Bank</option>
              <option value="bank-to-cash">Bank ke Kas</option>
              <option value="bank-to-bank">Bank ke Bank</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-navy-100 p-5">
          <p className="text-sm text-navy-600 mb-1">Total Transaksi</p>
          <p className="text-2xl font-bold text-navy-900">0</p>
        </div>
        <div className="bg-white rounded-xl border border-navy-100 p-5">
          <p className="text-sm text-navy-600 mb-1">Total Transfer</p>
          <p className="text-2xl font-bold text-blue-600">Rp 0</p>
        </div>
        <div className="bg-white rounded-xl border border-navy-100 p-5">
          <p className="text-sm text-navy-600 mb-1">Bulan Ini</p>
          <p className="text-2xl font-bold text-navy-900">Rp 0</p>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden">
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-100 rounded-full mb-4">
            <ArrowRightLeft size={32} className="text-navy-400" strokeWidth={ICON_STROKE} />
          </div>
          <p className="text-navy-600 font-medium">Belum ada transaksi transfer</p>
          <p className="text-navy-500 text-sm mt-1">Klik tombol "Tambah Transfer" untuk memulai</p>
        </div>
      </div>
    </div>
  );
}
