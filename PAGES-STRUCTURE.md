# Pages Folder Structure Guide

## 🎯 Recommended Structure for Enterprise Scale

Untuk project accounting yang akan berkembang, gunakan **feature-based folder structure**:

```
src/pages/
├── auth/                    # Authentication pages
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── ForgotPassword.tsx
│   └── ResetPassword.tsx
│
├── dashboard/               # Dashboard pages
│   ├── Dashboard.tsx
│   └── index.ts
│
├── accounting/              # Core accounting features
│   ├── Accounts.tsx        # Chart of Accounts
│   ├── Journals.tsx        # General Journal
│   ├── FiscalPeriods.tsx   # Fiscal Year & Periods
│   └── index.ts
│
├── transactions/            # Transaction management
│   ├── Invoices.tsx        # Sales Invoices
│   ├── Bills.tsx           # Purchase Bills
│   ├── Payments.tsx        # Payment Transactions
│   ├── CashBank.tsx        # Cash & Bank Transactions
│   └── index.ts
│
├── contacts/                # Contact management
│   ├── Customers.tsx
│   ├── Suppliers.tsx
│   ├── ContactList.tsx     # Combined view
│   └── index.ts
│
├── inventory/               # Inventory (future)
│   ├── Products.tsx
│   ├── StockMovement.tsx
│   └── index.ts
│
├── reports/                 # Financial reports
│   ├── IncomeStatement.tsx
│   ├── BalanceSheet.tsx
│   ├── CashFlow.tsx
│   ├── TrialBalance.tsx
│   ├── AgingReport.tsx
│   └── index.ts
│
├── settings/                # Settings pages
│   ├── Profile.tsx
│   ├── Company.tsx
│   ├── Users.tsx
│   ├── Branches.tsx
│   ├── Departments.tsx
│   ├── Integration.tsx
│   └── index.ts
│
└── index.ts                 # Export all pages

```

## 📝 Current Structure (Flat)

```
src/pages/
├── Dashboard.tsx
├── Login.tsx
├── Register.tsx
├── Accounts.tsx
└── Journals.tsx
```

## 🔄 Migration Plan

### Phase 1: Create New Structure (Non-Breaking)
Buat folder baru tanpa menghapus file lama:

```bash
# Create folders
mkdir -p src/pages/{auth,dashboard,accounting,transactions,contacts,reports,settings}

# Copy files to new locations (keep originals)
cp src/pages/Login.tsx src/pages/auth/
cp src/pages/Register.tsx src/pages/auth/
cp src/pages/Dashboard.tsx src/pages/dashboard/
cp src/pages/Accounts.tsx src/pages/accounting/
cp src/pages/Journals.tsx src/pages/accounting/
```

### Phase 2: Update Imports
Update routing di `App.tsx`:

```tsx
// ❌ Old imports
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';

// ✅ New imports
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Accounts from './pages/accounting/Accounts';
```

### Phase 3: Create Index Files
Buat `index.ts` di setiap folder untuk clean exports:

```tsx
// src/pages/auth/index.ts
export { default as Login } from './Login';
export { default as Register } from './Register';

// src/pages/accounting/index.ts
export { default as Accounts } from './Accounts';
export { default as Journals } from './Journals';

// Usage in App.tsx
import { Login, Register } from './pages/auth';
import { Accounts, Journals } from './pages/accounting';
```

### Phase 4: Remove Old Files
Setelah semua imports diupdate dan tested, hapus file lama.

## 🎨 Naming Conventions

### File Names
- **PascalCase** untuk component files: `Accounts.tsx`, `IncomeStatement.tsx`
- **camelCase** untuk utility files: `index.ts`, `types.ts`

### Folder Names
- **lowercase** dengan dash untuk multi-word: `cash-bank/`, `fiscal-periods/`
- **Singular** untuk feature folders: `dashboard/`, `setting/`
- **Plural** untuk collection folders: `reports/`, `transactions/`

## 📦 Index File Pattern

Setiap folder harus memiliki `index.ts` untuk clean exports:

```tsx
// src/pages/accounting/index.ts
export { default as Accounts } from './Accounts';
export { default as Journals } from './Journals';
export { default as FiscalPeriods } from './FiscalPeriods';

// Usage
import { Accounts, Journals, FiscalPeriods } from '@/pages/accounting';
```

## 🗂️ Feature-Based Organization Benefits

### 1. **Scalability**
- Mudah menambah feature baru
- Tidak ada file clutter
- Clear separation of concerns

### 2. **Maintainability**
- Mudah menemukan file
- Logical grouping
- Easier code reviews

### 3. **Team Collaboration**
- Multiple developers can work on different features
- Reduced merge conflicts
- Clear ownership

### 4. **Code Splitting**
- Easier to implement lazy loading
- Better bundle optimization
- Faster initial load

## 🚀 Lazy Loading Example

```tsx
// App.tsx
import { lazy, Suspense } from 'react';

// Lazy load pages by feature
const Accounts = lazy(() => import('./pages/accounting/Accounts'));
const Journals = lazy(() => import('./pages/accounting/Journals'));
const IncomeStatement = lazy(() => import('./pages/reports/IncomeStatement'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/accounts" element={<Accounts />} />
        <Route path="/journals" element={<Journals />} />
        <Route path="/reports/income-statement" element={<IncomeStatement />} />
      </Routes>
    </Suspense>
  );
}
```

## 📋 Routing Structure

Routing harus match dengan folder structure:

```tsx
// App.tsx
<Routes>
  {/* Auth */}
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  
  {/* Dashboard */}
  <Route path="/" element={<Dashboard />} />
  
  {/* Accounting */}
  <Route path="/accounting/accounts" element={<Accounts />} />
  <Route path="/accounting/journals" element={<Journals />} />
  
  {/* Transactions */}
  <Route path="/transactions/invoices" element={<Invoices />} />
  <Route path="/transactions/payments" element={<Payments />} />
  
  {/* Reports */}
  <Route path="/reports/income-statement" element={<IncomeStatement />} />
  <Route path="/reports/balance-sheet" element={<BalanceSheet />} />
  
  {/* Settings */}
  <Route path="/settings/profile" element={<Profile />} />
  <Route path="/settings/company" element={<Company />} />
</Routes>
```

## 🎯 Best Practices

### 1. One Page = One Feature
Setiap page harus fokus pada satu feature utama.

### 2. Keep Pages Thin
Pages hanya untuk layout dan composition. Logic ada di:
- **Components**: UI logic
- **Hooks**: Data fetching
- **Services**: API calls
- **Utils**: Helper functions

### 3. Consistent Structure
Semua pages dalam satu folder harus punya struktur yang sama:

```tsx
// Standard page structure
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useJournals } from '@/hooks';
import { JournalTable, JournalForm } from '@/components/journals';

export default function Journals() {
  const { t } = useTranslation();
  const { data, isLoading } = useJournals();

  return (
    <div className="space-y-6">
      <header>{/* Page header */}</header>
      <main>{/* Page content */}</main>
    </div>
  );
}
```

### 4. Use Index Files
Selalu buat `index.ts` untuk clean exports:

```tsx
// ✅ Good
import { Accounts, Journals } from '@/pages/accounting';

// ❌ Avoid
import Accounts from '@/pages/accounting/Accounts';
import Journals from '@/pages/accounting/Journals';
```

## 📊 Comparison

| Aspect | Flat Structure | Feature-Based |
|--------|---------------|---------------|
| **Scalability** | ⚠️ Limited | ✅ Excellent |
| **Organization** | ⚠️ Gets messy | ✅ Clean |
| **Navigation** | ✅ Simple | ⚠️ More folders |
| **Team Work** | ⚠️ Conflicts | ✅ Parallel work |
| **Code Splitting** | ⚠️ Manual | ✅ Natural |
| **Maintenance** | ⚠️ Hard at scale | ✅ Easy |

## 🎓 Recommendation

**For Accounting App (Enterprise Scale):**
- ✅ Use **Feature-Based Structure**
- ✅ Implement **Lazy Loading**
- ✅ Create **Index Files**
- ✅ Follow **Naming Conventions**
- ✅ Keep **Pages Thin**

**Migration Strategy:**
1. Create new folder structure
2. Copy files (don't move yet)
3. Update imports gradually
4. Test thoroughly
5. Remove old files

## 📚 Resources

- [React Router - Code Splitting](https://reactrouter.com/en/main/guides/code-splitting)
- [React - Lazy Loading](https://react.dev/reference/react/lazy)
- [Folder Structure Best Practices](https://react.dev/learn/thinking-in-react#step-1-break-the-ui-into-a-component-hierarchy)
