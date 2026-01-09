# Development Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Backend API running on http://127.0.0.1:8000

### Installation
```bash
cd accounting-frontend
npm install
```

### Environment Setup
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Development Server
```bash
npm run dev
# App runs on http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview  # Preview production build
```

## 📁 Project Structure

See [STRUCTURE.md](./STRUCTURE.md) for detailed folder structure documentation.

## 🎯 Development Workflow

### 1. Create a New Feature

#### Step 1: Define Types
```tsx
// src/types/index.ts
export interface Invoice {
  id: string;
  invoice_number: string;
  total_amount: number;
  status: string;
}
```

#### Step 2: Create API Service
```tsx
// src/services/api/invoice.service.ts
import { BaseApiService } from './base';
import { Invoice } from '@/types';

class InvoiceService extends BaseApiService {
  constructor() {
    super('/invoices');
  }

  async send(id: string): Promise<Invoice> {
    const response = await api.post(`${this.basePath}/${id}/send`);
    return response.data.data;
  }
}

export const invoiceService = new InvoiceService();
```

#### Step 3: Create Custom Hooks
```tsx
// src/hooks/useInvoices.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { invoiceService } from '@/services/api';

export const useInvoices = () => {
  return useQuery({
    queryKey: ['invoices'],
    queryFn: () => invoiceService.getAll(),
  });
};

export const useSendInvoice = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => invoiceService.send(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
    },
  });
};
```

#### Step 4: Create Components
```tsx
// src/components/invoices/InvoiceList.tsx
import { useInvoices, useSendInvoice } from '@/hooks';

export default function InvoiceList() {
  const { data: invoices, isLoading } = useInvoices();
  const sendMutation = useSendInvoice();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {invoices?.map(invoice => (
        <div key={invoice.id}>
          <span>{invoice.invoice_number}</span>
          <button onClick={() => sendMutation.mutate(invoice.id)}>
            Send
          </button>
        </div>
      ))}
    </div>
  );
}
```

#### Step 5: Create Page
```tsx
// src/pages/Invoices.tsx
import { InvoiceList } from '@/components/invoices';

export default function Invoices() {
  return (
    <div>
      <h1>Invoices</h1>
      <InvoiceList />
    </div>
  );
}
```

#### Step 6: Add Route
```tsx
// src/App.tsx
import Invoices from './pages/Invoices';

<Route path="/invoices" element={<Invoices />} />
```

#### Step 7: Add Translations
```json
// src/locales/id.json
{
  "invoices": {
    "title": "Faktur",
    "send": "Kirim",
    "status": "Status"
  }
}

// src/locales/en.json
{
  "invoices": {
    "title": "Invoices",
    "send": "Send",
    "status": "Status"
  }
}
```

### 2. Create Reusable Components

#### UI Component Example
```tsx
// src/components/ui/Card.tsx
interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl border border-navy-100 shadow-sm ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-navy-100">
          <h3 className="text-lg font-bold text-navy-900">{title}</h3>
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
```

### 3. State Management with Zustand

```tsx
// src/stores/settingsStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'light' | 'dark';
  currency: string;
  dateFormat: string;
  setTheme: (theme: 'light' | 'dark') => void;
  setCurrency: (currency: string) => void;
  setDateFormat: (format: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      currency: 'IDR',
      dateFormat: 'DD/MM/YYYY',
      setTheme: (theme) => set({ theme }),
      setCurrency: (currency) => set({ currency }),
      setDateFormat: (dateFormat) => set({ dateFormat }),
    }),
    {
      name: 'settings-storage',
    }
  )
);
```

## 🎨 Styling Guidelines

### Tailwind CSS Classes
```tsx
// Color Palette
const colors = {
  primary: 'bg-emerald-600 text-white',
  secondary: 'bg-navy-900 text-white',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
};

// Spacing
const spacing = {
  card: 'p-6',
  section: 'space-y-6',
  button: 'px-4 py-2',
};

// Borders
const borders = {
  card: 'rounded-2xl border border-navy-100',
  input: 'rounded-lg border border-navy-200',
  button: 'rounded-lg',
};
```

### Component Styling Pattern
```tsx
export default function MyComponent() {
  return (
    <div className="bg-white rounded-2xl border border-navy-100 shadow-sm p-6">
      <h2 className="text-xl font-bold text-navy-900 mb-4">Title</h2>
      <p className="text-navy-600">Content</p>
    </div>
  );
}
```

## 🔧 Utility Functions

### Formatting
```tsx
import { formatCurrency, formatDate } from '@/utils/format';

const amount = formatCurrency(1000000); // Rp 1.000.000
const date = formatDate('2024-01-15'); // 15 Januari 2024
```

### Validation
```tsx
import { isValidEmail, validateRequired } from '@/utils/validation';

const emailError = validateEmail('test@example.com');
const requiredError = validateRequired(value);
```

### Constants
```tsx
import { ICON_STROKE, COLORS, JOURNAL_STATUS } from '@/utils/constants';

<Icon size={20} strokeWidth={ICON_STROKE} />
```

## 🌐 Internationalization

### Using Translations
```tsx
import { useTranslation } from 'react-i18next';

export default function MyComponent() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t('dashboard.title')}</h1>
      <p>{t('dashboard.subtitle')}</p>
    </div>
  );
}
```

### Adding New Translations
```json
// src/locales/id.json
{
  "myFeature": {
    "title": "Judul",
    "description": "Deskripsi"
  }
}

// src/locales/en.json
{
  "myFeature": {
    "title": "Title",
    "description": "Description"
  }
}
```

## 🧪 Testing (Future)

### Unit Tests
```tsx
// src/components/ui/__tests__/Button.test.tsx
import { render, screen } from '@testing-library/react';
import Button from '../Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

### Integration Tests
```tsx
// src/pages/__tests__/Journals.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import Journals from '../Journals';

test('displays journals list', async () => {
  render(<Journals />);
  await waitFor(() => {
    expect(screen.getByText('Journal Umum')).toBeInTheDocument();
  });
});
```

## 📦 Code Organization Tips

### 1. Keep Components Small
- Single responsibility principle
- Extract complex logic into hooks
- Break down large components

### 2. Use TypeScript
- Define interfaces for all props
- Use type inference where possible
- Avoid `any` type

### 3. Consistent Naming
- Components: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: Match component name

### 4. Import Order
```tsx
// 1. React and third-party
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. Internal modules
import { useJournals } from '@/hooks';
import { journalService } from '@/services/api';

// 3. Components
import Button from '@/components/ui/Button';
import { JournalTable } from '@/components/journals';

// 4. Types
import { Journal } from '@/types';

// 5. Utils and constants
import { formatCurrency } from '@/utils/format';
import { ICON_STROKE } from '@/utils/constants';

// 6. Styles (if any)
import './styles.css';
```

## 🐛 Debugging

### React Query Devtools
```tsx
// src/main.tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

### Console Logging
```tsx
// Development only
if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}
```

## 🚀 Performance Optimization

### 1. Code Splitting
```tsx
import { lazy, Suspense } from 'react';

const Journals = lazy(() => import('./pages/Journals'));

<Suspense fallback={<div>Loading...</div>}>
  <Journals />
</Suspense>
```

### 2. Memoization
```tsx
import { useMemo, useCallback } from 'react';

const filteredData = useMemo(() => {
  return data.filter(item => item.status === 'active');
}, [data]);

const handleClick = useCallback(() => {
  // Handler logic
}, [dependencies]);
```

### 3. React Query Caching
```tsx
useQuery({
  queryKey: ['journals'],
  queryFn: fetchJournals,
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 10 * 60 * 1000, // 10 minutes
});
```

## 📝 Git Workflow

### Commit Messages
```
feat: add invoice creation form
fix: resolve journal balance calculation
refactor: extract journal form into component
docs: update development guide
style: format code with prettier
test: add unit tests for Button component
```

### Branch Naming
```
feature/invoice-management
bugfix/journal-balance-issue
refactor/component-structure
docs/api-documentation
```

## 🔒 Security Best Practices

1. **Never commit sensitive data** (.env files)
2. **Validate user input** on frontend and backend
3. **Sanitize data** before rendering
4. **Use HTTPS** in production
5. **Implement CSRF protection**
6. **Keep dependencies updated**

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Zustand](https://github.com/pmndrs/zustand)
- [Tailwind CSS](https://tailwindcss.com)
- [i18next](https://www.i18next.com)
