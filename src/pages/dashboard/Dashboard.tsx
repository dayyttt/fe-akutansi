import { TrendingUp, TrendingDown, DollarSign, FileText, ArrowUpRight, Activity, PieChart as PieChartIcon, BarChart2 } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';
import Button from '@/components/ui/Button';
import { useTranslation } from 'react-i18next';
import {
  useDashboardStatistics,
  useCashFlowData,
  useProfitTrend,
  useRevenueByCategory,
  useExpenseBreakdown,
  useArApTrend,
  useRecentTransactions,
} from '@/hooks';

const ICON_STROKE = 1.5;

export default function Dashboard() {
  const { t } = useTranslation();
  
  // Fetch all dashboard data
  const { data: statistics, isLoading: statsLoading } = useDashboardStatistics();
  const { data: cashFlowData = [], isLoading: cashFlowLoading } = useCashFlowData(6);
  const { data: profitData = [], isLoading: profitLoading } = useProfitTrend(6);
  const { data: revenueByCategory = [] } = useRevenueByCategory();
  const { data: expenseBreakdown = [] } = useExpenseBreakdown();
  const { data: arApData = [] } = useArApTrend(6);
  const { data: recentTransactions = [] } = useRecentTransactions(5);

  // Format currency
  const formatCurrency = (value: number) => {
    return `Rp ${(value / 1000000).toFixed(0)} jt`;
  };
  
  const stats = [
    { 
      label: t('dashboard.totalRevenue'), 
      value: statistics ? formatCurrency(statistics.revenue) : 'Rp 0M', 
      change: '+12.5%', 
      trend: 'up',
      icon: DollarSign,
      color: 'emerald'
    },
    { 
      label: t('dashboard.netProfit'), 
      value: statistics ? formatCurrency(statistics.net_profit) : 'Rp 0M', 
      change: '+18.2%', 
      trend: 'up',
      icon: TrendingUp,
      color: 'emerald'
    },
    { 
      label: t('dashboard.totalExpenses'), 
      value: statistics ? formatCurrency(statistics.expenses) : 'Rp 0M', 
      change: '-5.4%', 
      trend: 'down',
      icon: TrendingDown,
      color: 'amber'
    },
    { 
      label: t('dashboard.activeInvoices'), 
      value: statistics?.active_invoices?.toString() || '0', 
      change: '+8', 
      trend: 'up',
      icon: FileText,
      color: 'emerald'
    },
  ];

  // Loading state
  if (statsLoading || cashFlowLoading || profitLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-navy-200 border-t-emerald-600 mb-4"></div>
          <p className="text-navy-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-navy-900">Beranda</h1>
        <p className="text-navy-600 mt-1">Selamat datang kembali! Berikut ringkasan bisnis Anda.</p>
      </div>

      {/* Glassmorphism KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          
          return (
            <div 
              key={index} 
              className="relative bg-white/80 backdrop-blur-sm rounded-2xl border border-navy-100 p-6 hover:shadow-xl hover:shadow-navy-100/50 transition-all duration-300 group overflow-hidden"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${
                stat.color === 'emerald' 
                  ? 'from-emerald-50/50 to-transparent' 
                  : 'from-amber-50/50 to-transparent'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${
                    stat.color === 'emerald' 
                      ? 'bg-emerald-100 text-emerald-600' 
                      : 'bg-amber-100 text-amber-600'
                  }`}>
                    <Icon size={24} strokeWidth={ICON_STROKE} />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-bold ${
                    stat.trend === 'up' ? 'text-emerald-600' : 'text-amber-600'
                  }`}>
                    {stat.trend === 'up' ? <TrendingUp size={16} strokeWidth={ICON_STROKE} /> : <TrendingDown size={16} strokeWidth={ICON_STROKE} />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-navy-600 mb-1 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-navy-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cash Flow Chart */}
        <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-navy-900">{t('dashboard.cashFlow')}</h2>
              <p className="text-sm text-navy-600">{t('dashboard.cashFlowDesc')}</p>
            </div>
            <Button variant="ghost" icon={<ArrowUpRight size={14} strokeWidth={ICON_STROKE} />}>
              Detail
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={cashFlowData}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                formatter={(value: number | undefined) => [`Rp ${value || 0} jt`, '']}
              />
              <Area 
                type="monotone" 
                dataKey="income" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorIncome)" 
                strokeWidth={3}
                name="Pendapatan"
              />
              <Area 
                type="monotone" 
                dataKey="expense" 
                stroke="#f59e0b" 
                fillOpacity={1} 
                fill="url(#colorExpense)" 
                strokeWidth={3}
                name="Pengeluaran"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Profit Trend Chart */}
        <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-navy-900">{t('dashboard.profitTrend')}</h2>
              <p className="text-sm text-navy-600">{t('dashboard.profitTrendDesc')}</p>
            </div>
            <Button variant="ghost" icon={<ArrowUpRight size={14} strokeWidth={ICON_STROKE} />}>
              Detail
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                formatter={(value: number | undefined) => [`Rp ${value || 0} jt`, 'Laba']}
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Additional Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue by Category - Pie Chart */}
        <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <PieChartIcon size={20} className="text-emerald-600" strokeWidth={ICON_STROKE} />
                {t('dashboard.revenueByCategory')}
              </h2>
              <p className="text-sm text-navy-600">{t('dashboard.revenueByCategoryDesc')}</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={revenueByCategory as any}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {revenueByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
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
                formatter={(value: number | undefined) => [`Rp ${value || 0} jt`, '']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {revenueByCategory.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-navy-700">{item.name}</span>
                </div>
                <span className="font-semibold text-navy-900">Rp {item.value} jt</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expense Breakdown - Bar Chart */}
        <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <BarChart2 size={20} className="text-amber-600" strokeWidth={ICON_STROKE} />
                {t('dashboard.expenseBreakdown')}
              </h2>
              <p className="text-sm text-navy-600">{t('dashboard.expenseBreakdownDesc')}</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={expenseBreakdown} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#64748b' }} stroke="#cbd5e1" />
              <YAxis 
                type="category" 
                dataKey="category" 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                width={80}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                formatter={(value: number | undefined) => [`Rp ${value || 0} jt`, 'Jumlah']}
              />
              <Bar dataKey="amount" fill="#f59e0b" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AR vs AP - Comparison Chart */}
        <div className="bg-white rounded-2xl border border-navy-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-navy-900">{t('dashboard.arVsAp')}</h2>
              <p className="text-sm text-navy-600">{t('dashboard.arVsApDesc')}</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={arApData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                tickLine={false}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#64748b' }} 
                stroke="#cbd5e1"
                tickLine={false}
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '13px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                formatter={(value: number | undefined) => [`Rp ${value || 0} jt`, '']}
              />
              <Legend 
                wrapperStyle={{ fontSize: '13px', paddingTop: '10px' }}
                iconType="circle"
              />
              <Bar dataKey="receivable" fill="#10b981" radius={[8, 8, 0, 0]} name="Piutang" />
              <Bar dataKey="payable" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Hutang" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions Table with Zebra Striping */}
      <div className="bg-white rounded-2xl border border-navy-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-navy-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <Activity size={20} className="text-emerald-600" strokeWidth={ICON_STROKE} />
                {t('dashboard.recentTransactions')}
              </h2>
              <p className="text-sm text-navy-600 mt-1">{t('dashboard.recentTransactionsDesc')}</p>
            </div>
            <Button variant="ghost" icon={<ArrowUpRight size={14} strokeWidth={ICON_STROKE} />}>
              {t('common.viewAll')}
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-navy-50 border-b border-navy-100">
              <tr>
                <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('dashboard.transactionNumber')}</th>
                <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('dashboard.description')}</th>
                <th className="text-left py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('dashboard.date')}</th>
                <th className="text-right py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('dashboard.amount')}</th>
                <th className="text-center py-4 px-6 text-xs font-bold text-navy-700 uppercase tracking-wider">{t('dashboard.status')}</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((transaction, index) => (
                <tr 
                  key={transaction.id} 
                  className={`border-b border-navy-50 hover:bg-navy-50/50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-navy-50/30'
                  }`}
                >
                  <td className="py-4 px-6">
                    <span className="font-mono text-sm font-semibold text-navy-900">{transaction.transaction_number || transaction.id}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm font-medium text-navy-900">{transaction.description}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-navy-600">
                      {new Date(transaction.date).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="text-sm font-bold text-navy-900">
                      Rp {(transaction.amount / 1000000).toFixed(1)} jt
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                      transaction.status === 'posted' 
                        ? 'bg-emerald-100 text-emerald-700'
                        : transaction.status === 'draft'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {transaction.status === 'posted' ? 'Diposting' : transaction.status === 'draft' ? 'Draft' : 'Batal'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
