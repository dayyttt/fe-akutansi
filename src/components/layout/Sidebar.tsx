import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  Users, 
  Receipt,
  BarChart3,
  Settings,
  Building2,
  Wallet,
  ShoppingCart,
  ChevronDown,
  ChevronRight,
  BookMarked,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight
} from 'lucide-react';

const ICON_STROKE = 1.5;

interface MenuItem {
  icon: any;
  label: string;
  path?: string;
  children?: { label: string; path: string; icon?: any }[];
}

export default function Sidebar() {
  const location = useLocation();
  // const { t } = useTranslation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['accounting', 'cash-bank']);

  const menuItems: MenuItem[] = [
    { 
      icon: LayoutDashboard, 
      label: 'Beranda', 
      path: '/' 
    },
    { 
      icon: BookOpen, 
      label: 'Akuntansi',
      children: [
        { label: 'Bagan Akun (COA)', path: '/accounts', icon: BookMarked },
        { label: 'Jurnal Umum', path: '/journals', icon: FileText },
        { label: 'Buku Besar', path: '/ledger', icon: BookOpen },
      ]
    },
    { 
      icon: Wallet, 
      label: 'Kas & Bank',
      children: [
        { label: 'Kas Masuk', path: '/cash-in', icon: TrendingUp },
        { label: 'Kas Keluar', path: '/cash-out', icon: TrendingDown },
        { label: 'Transfer', path: '/transfer', icon: ArrowLeftRight },
      ]
    },
    { 
      icon: Receipt, 
      label: 'Transaksi',
      children: [
        { label: 'Faktur Penjualan', path: '/invoices/sales', icon: Receipt },
        { label: 'Faktur Pembelian', path: '/invoices/purchase', icon: ShoppingCart },
      ]
    },
    { 
      icon: Users, 
      label: 'Kontak', 
      path: '/contacts' 
    },
    { 
      icon: BarChart3, 
      label: 'Laporan',
      children: [
        { label: 'Laba Rugi', path: '/reports/income-statement', icon: DollarSign },
        { label: 'Neraca', path: '/reports/balance-sheet', icon: BarChart3 },
        { label: 'Arus Kas', path: '/reports/cash-flow', icon: TrendingUp },
        { label: 'Neraca Saldo', path: '/reports/trial-balance', icon: BookOpen },
      ]
    },
    { 
      icon: Settings, 
      label: 'Pengaturan', 
      path: '/settings' 
    },
  ];

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev => 
      prev.includes(label) 
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const isPathActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const isMenuActive = (item: MenuItem) => {
    if (item.path) return isPathActive(item.path);
    if (item.children) {
      return item.children.some(child => isPathActive(child.path));
    }
    return false;
  };

  return (
    <div className="w-64 bg-navy-800 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-navy-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Building2 size={22} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight">Akuntansi</h1>
            <p className="text-xs text-navy-400">Toki Toki</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = isMenuActive(item);
          const isExpanded = expandedMenus.includes(item.label);
          
          // Menu with children (collapsible)
          if (item.children) {
            return (
              <div key={item.label}>
                {/* Parent Menu */}
                <button
                  onClick={() => toggleMenu(item.label)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-navy-700/70 text-white'
                      : 'text-navy-300 hover:bg-navy-700/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={20} strokeWidth={ICON_STROKE} className="group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown size={16} strokeWidth={ICON_STROKE} className="text-navy-400" />
                  ) : (
                    <ChevronRight size={16} strokeWidth={ICON_STROKE} className="text-navy-400" />
                  )}
                </button>

                {/* Children Menu */}
                {isExpanded && (
                  <div className="mt-1 ml-4 space-y-1">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      const isChildActive = isPathActive(child.path);
                      
                      return (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                            isChildActive
                              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                              : 'text-navy-400 hover:bg-navy-700/50 hover:text-white'
                          }`}
                        >
                          {ChildIcon && (
                            <ChildIcon size={16} strokeWidth={ICON_STROKE} className={isChildActive ? '' : 'group-hover:scale-110 transition-transform'} />
                          )}
                          <span className="text-sm font-medium">{child.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          
          // Single menu item (no children)
          return (
            <Link
              key={item.path}
              to={item.path!}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                  : 'text-navy-300 hover:bg-navy-700/50 hover:text-white'
              }`}
            >
              <Icon size={20} strokeWidth={ICON_STROKE} className={isActive ? '' : 'group-hover:scale-110 transition-transform'} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-navy-700/50">
        <div className="text-xs text-navy-500 text-center">
          v1.0.0 • 2026
        </div>
      </div>
    </div>
  );
}
