import { CheckCircle, XCircle, Clock, Edit2, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '@/components/ui/Button';
import type { Journal } from '@/types';
import { ICON_STROKE } from '@/utils/constants';

interface JournalTableProps {
  journals: Journal[];
  onEdit: (journal: Journal) => void;
  onDelete: (id: string) => void;
  onPost: (id: string) => void;
  onVoid: (id: string) => void;
  isPostLoading?: boolean;
  isVoidLoading?: boolean;
  isDeleteLoading?: boolean;
}

export default function JournalTable({
  journals,
  onEdit,
  onDelete,
  onPost,
  onVoid,
  isPostLoading = false,
  isVoidLoading = false,
  isDeleteLoading = false,
}: JournalTableProps) {
  const { t } = useTranslation();

  const getStatusBadge = (status: string) => {
    const badges = {
      draft: {
        bg: 'bg-amber-100',
        text: 'text-amber-700',
        icon: Clock,
        label: t('journals.draft'),
      },
      posted: {
        bg: 'bg-emerald-100',
        text: 'text-emerald-700',
        icon: CheckCircle,
        label: t('journals.posted'),
      },
      void: {
        bg: 'bg-red-100',
        text: 'text-red-700',
        icon: XCircle,
        label: t('journals.voided'),
      },
    };
    return badges[status as keyof typeof badges] || badges.draft;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-navy-50 border-b border-navy-100">
          <tr>
            <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.journalNumber')}
            </th>
            <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.transactionDate')}
            </th>
            <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.description')}
            </th>
            <th className="text-right py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.totalDebit')}
            </th>
            <th className="text-right py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.totalCredit')}
            </th>
            <th className="text-center py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.status')}
            </th>
            <th className="text-center py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">
              {t('journals.actions')}
            </th>
          </tr>
        </thead>
        <tbody>
          {journals.map((journal, index) => {
            const statusBadge = getStatusBadge(journal.status);
            const StatusIcon = statusBadge.icon;

            return (
              <tr
                key={journal.id}
                className={`border-b border-navy-50 hover:bg-navy-50/50 transition-colors ${
                  index % 2 === 0 ? 'bg-white' : 'bg-navy-50/30'
                }`}
              >
                <td className="py-4 px-6">
                  <span className="font-mono text-sm font-semibold text-navy-900">
                    {journal.journal_number}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm text-navy-600">
                    {new Date(journal.transaction_date).toLocaleDateString('id-ID', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm font-medium text-navy-900">{journal.description}</span>
                </td>
                <td className="py-4 px-6 text-right">
                  <span className="text-sm font-bold text-navy-900">
                    Rp {(journal.total_debit || 0).toLocaleString('id-ID')}
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <span className="text-sm font-bold text-navy-900">
                    Rp {(journal.total_credit || 0).toLocaleString('id-ID')}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${statusBadge.bg} ${statusBadge.text}`}
                  >
                    <StatusIcon size={14} strokeWidth={ICON_STROKE} />
                    {statusBadge.label}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-center gap-1.5">
                    {journal.status === 'draft' && (
                      <>
                        <button
                          type="button"
                          onClick={() => onEdit(journal)}
                          className="p-2 text-navy-600 hover:bg-navy-100 rounded-lg transition-colors"
                          title="Edit jurnal"
                        >
                          <Edit2 size={16} strokeWidth={ICON_STROKE} />
                        </button>
                        <Button
                          variant="success"
                          onClick={() => onPost(journal.id)}
                          loading={isPostLoading}
                        >
                          Post
                        </Button>
                        <button
                          type="button"
                          onClick={() => onDelete(journal.id)}
                          disabled={isDeleteLoading}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                          title="Hapus jurnal"
                        >
                          <Trash2 size={16} strokeWidth={ICON_STROKE} />
                        </button>
                      </>
                    )}
                    {journal.status === 'posted' && (
                      <button
                        type="button"
                        onClick={() => onVoid(journal.id)}
                        disabled={isVoidLoading}
                        className="px-3 py-1.5 text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors disabled:opacity-50"
                        title="Batalkan jurnal (void)"
                      >
                        {isVoidLoading ? 'Loading...' : 'Void'}
                      </button>
                    )}
                    {journal.status === 'void' && (
                      <span className="text-xs text-navy-400 italic">-</span>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
