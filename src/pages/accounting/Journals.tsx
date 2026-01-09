import { useState } from 'react';
import { Plus, Search, FileText, Filter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { JournalForm, JournalTable } from '@/components/journals';
import { 
  useJournals, 
  useAccounts, 
  useCreateJournal, 
  useUpdateJournal, 
  useDeleteJournal,
  usePostJournal,
  useVoidJournal 
} from '@/hooks';
import type { Journal } from '@/types';
import type { JournalFormData } from '@/types/form';

const ICON_STROKE = 1.5;

export default function Journals() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJournal, setEditingJournal] = useState<Journal | null>(null);
  
  const { t } = useTranslation();

  // Fetch data
  const { data: journalsData, isLoading, error } = useJournals();
  const { data: accountsData } = useAccounts();

  // Mutations
  const createMutation = useCreateJournal();
  const updateMutation = useUpdateJournal();
  const deleteMutation = useDeleteJournal();
  const postMutation = usePostJournal();
  const voidMutation = useVoidJournal();

  const journals = Array.isArray(journalsData) ? journalsData : ((journalsData as any)?.data || []);
  const accounts = Array.isArray(accountsData) ? accountsData : ((accountsData as any)?.data || []);

  const filteredJournals = journals.filter((journal: Journal) => {
    const matchesSearch = 
      journal.journal_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      journal.description?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || journal.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleEdit = (journal: Journal) => {
    setEditingJournal(journal);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm(t('journals.confirmDelete'))) {
      deleteMutation.mutate(id);
    }
  };

  const handlePost = (id: string) => {
    if (confirm(t('journals.confirmPost'))) {
      postMutation.mutate(id);
    }
  };

  const handleVoid = (id: string) => {
    if (confirm(t('journals.confirmVoid'))) {
      voidMutation.mutate({ id });
    }
  };

  const handleSubmit = (data: JournalFormData) => {
    if (editingJournal) {
      updateMutation.mutate({ id: editingJournal.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingJournal(null);
  };

  // Convert journal to form data for editing
  const getInitialFormData = (): JournalFormData | undefined => {
    if (!editingJournal) return undefined;
    
    return {
      transaction_date: editingJournal.transaction_date,
      description: editingJournal.description,
      lines: editingJournal.entries?.map((entry) => ({
        account_id: entry.account_id,
        debit: entry.debit || 0,
        credit: entry.credit || 0,
        description: entry.description || '',
      })) || [],
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900 flex items-center gap-3">
            <FileText size={32} className="text-emerald-600" strokeWidth={ICON_STROKE} />
            {t('journals.title')}
          </h1>
          <p className="text-navy-600 mt-1">{t('journals.subtitle')}</p>
        </div>
        <Button 
          variant="success" 
          icon={<Plus size={18} strokeWidth={ICON_STROKE} />}
          onClick={() => setIsModalOpen(true)}
        >
          {t('journals.addJournal')}
        </Button>
      </div>

      {/* Filters & Search Card */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400" size={20} strokeWidth={ICON_STROKE} />
            <input
              type="text"
              placeholder={t('journals.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400" size={20} strokeWidth={ICON_STROKE} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-navy-50/50 border border-navy-200 rounded-xl text-navy-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
            >
              <option value="all">{t('journals.allStatus')}</option>
              <option value="draft">{t('journals.draft')}</option>
              <option value="posted">{t('journals.posted')}</option>
              <option value="void">{t('journals.voided')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      {!isLoading && !error && journals.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-navy-100 p-5">
            <p className="text-sm text-navy-600 mb-1">{t('journals.totalJournals')}</p>
            <p className="text-2xl font-bold text-navy-900">{journals.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-navy-100 p-5">
            <p className="text-sm text-navy-600 mb-1">{t('journals.filteredResults')}</p>
            <p className="text-2xl font-bold text-navy-900">{filteredJournals.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-navy-100 p-5">
            <p className="text-sm text-navy-600 mb-1">{t('journals.posted')}</p>
            <p className="text-2xl font-bold text-emerald-600">
              {journals.filter((j: Journal) => j.status === 'posted').length}
            </p>
          </div>
        </div>
      )}

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-navy-200 border-t-emerald-600"></div>
            <p className="mt-4 text-navy-600 font-medium">{t('journals.loadingJournals')}</p>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-red-600 font-medium">{t('journals.failedToLoad')}</p>
            <p className="text-navy-500 text-sm mt-1">{t('journals.tryAgain')}</p>
          </div>
        ) : filteredJournals.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-navy-100 rounded-full mb-4">
              <FileText size={32} className="text-navy-400" strokeWidth={ICON_STROKE} />
            </div>
            <p className="text-navy-600 font-medium">{t('journals.noJournalsFound')}</p>
            <p className="text-navy-500 text-sm mt-1">{t('journals.noJournalsDesc')}</p>
          </div>
        ) : (
          <JournalTable
            journals={filteredJournals}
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

      {/* Create/Edit Journal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingJournal ? t('journals.editJournal') : t('journals.createJournal')}
        size="xl"
      >
        <JournalForm
          initialData={getInitialFormData()}
          accounts={accounts}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
          isLoading={editingJournal ? updateMutation.isPending : createMutation.isPending}
        />
      </Modal>
    </div>
  );
}
