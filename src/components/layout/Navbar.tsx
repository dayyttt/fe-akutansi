import { useAuthStore } from '../../stores/authStore';
import { LogOut, User, Bell, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../ui/LanguageSwitcher';

const ICON_STROKE = 1.5;

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="bg-white border-b border-navy-100 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex items-center gap-4 flex-1 max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-navy-400" size={18} strokeWidth={ICON_STROKE} />
            <input
              type="text"
              placeholder={t('common.search') + ' transactions, accounts, invoices...'}
              className="w-full pl-10 pr-4 py-2.5 bg-navy-50/50 border border-navy-200 rounded-lg text-sm text-navy-900 placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Notifications */}
          <button className="relative p-2 text-navy-600 hover:bg-navy-50 rounded-lg transition-colors">
            <Bell size={20} strokeWidth={ICON_STROKE} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white"></span>
          </button>

          {/* Divider */}
          <div className="h-8 w-px bg-navy-200"></div>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-sm">
              <User size={18} className="text-white" strokeWidth={2.5} />
            </div>
            <div className="text-sm">
              <div className="font-semibold text-navy-900">{user?.name}</div>
              <div className="text-xs text-navy-500">{user?.email}</div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-sm text-navy-700 hover:bg-navy-50 rounded-lg transition-colors"
            title={t('auth.logout')}
          >
            <LogOut size={16} strokeWidth={ICON_STROKE} />
          </button>
        </div>
      </div>
    </div>
  );
}
