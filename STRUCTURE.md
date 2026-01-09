# Frontend Structure Documentation

## 📁 Folder Structure

```
src/
├── assets/              # Static assets (images, fonts, etc.)
├── components/          # Reusable components
│   ├── journals/       # Journal-specific components
│   │   ├── JournalForm.tsx
│   │   ├── JournalTable.tsx
│   │   └── index.ts
│   ├── layout/         # Layout components
│   │   ├── MainLayout.tsx
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   └── ui/             # UI components (Button, Modal, etc.)
│       ├── Button.tsx
│       ├── Modal.tsx
│       ├── LanguageSwitcher.tsx
│       └── index.ts
├── hooks/              # Custom React hooks
│   ├── useAccounts.ts
│   ├── useJournals.ts
│   └── index.ts
├── lib/                # Third-party library configurations
│   ├── axios.ts
│   └── queryClient.ts
├── locales/            # i18n translation files
│   ├── en.json
│   └── id.json
├── pages/              # Page components (routes)
│   ├── Accounts.tsx
│   ├── Dashboard.tsx
│   ├── Journals.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── services/           # API services
│   └── api/
│       ├── base.ts
│       ├── auth.service.ts
│       ├── account.service.ts
│       ├── journal.service.ts
│       └── index.ts
├── stores/             # Zustand state management
│   └── authStore.ts
├── types/              # TypeScript type definitions
│   ├── index.ts        # Common types
│   └── form.ts         # Form-specific types
├── utils/              # Utility functions
│   ├── constants.ts    # App constants
│   ├── format.ts       # Formatting utilities
│   ├── validation.ts   # Validation utilities
│   └── index.ts
├── App.tsx             # Main App component
├── main.tsx            # Entry point
├── i18n.ts             # i18n configuration
└── index.css           # Global styles
```

## 🎯 Design Principles

### 1. **Separation of Concerns**
- **Components**: Presentational logic only
- **Hooks**: Data fetching and state management
- **Services**: API communication
- **Utils**: Pure functions and helpers

### 2. **Scalability**
- Feature-based component organization (e.g., `components/journals/`)
- Centralized type definitions
- Reusable hooks and services
- Path aliases for clean imports (`@/components/...`)

### 3. **Maintainability**
- Consistent naming conventions
- Index files for clean exports
- TypeScript for type safety
- Modular architecture

## 📦 Key Directories

### `/components`
Reusable UI components organized by feature or type:
- **Feature-based**: `journals/`, `accounts/`, `invoices/`
- **Layout**: `layout/` for app structure
- **UI**: `ui/` for generic components (Button, Modal, etc.)

**Example:**
```tsx
import { JournalForm, JournalTable } from '@/components/journals';
import Button from '@/components/ui/Button';
```

### `/hooks`
Custom React hooks for data fetching and business logic:
- `useJournals()` - Fetch journals list
- `useCreateJournal()` - Create journal mutation
- `useAccounts()` - Fetch accounts list

**Example:**
```tsx
import { useJournals, useCreateJournal } from '@/hooks';

const { data: journals, isLoading } = useJournals();
const createMutation = useCreateJournal();
```

### `/services/api`
API service classes for backend communication:
- `BaseApiService` - Generic CRUD operations
- Feature-specific services extend base service
- Centralized API logic

**Example:**
```tsx
import { journalService, accountService } from '@/services/api';

const journals = await journalService.getAll();
const journal = await journalService.post(id);
```

### `/types`
TypeScript type definitions:
- `index.ts` - Domain models (User, Account, Journal, etc.)
- `form.ts` - Form data types
- Shared across the application

**Example:**
```tsx
import { Journal, Account } from '@/types';
import { JournalFormData } from '@/types/form';
```

### `/utils`
Utility functions and constants:
- `constants.ts` - App-wide constants
- `format.ts` - Formatting functions (currency, date, etc.)
- `validation.ts` - Validation functions

**Example:**
```tsx
import { formatCurrency, formatDate } from '@/utils/format';
import { isValidEmail } from '@/utils/validation';
import { ICON_STROKE, COLORS } from '@/utils/constants';
```

### `/stores`
Zustand state management:
- Global state (auth, theme, etc.)
- Persistent state with localStorage

**Example:**
```tsx
import { useAuthStore } from '@/stores/authStore';

const { user, token, login, logout } = useAuthStore();
```

## 🔧 Path Aliases

Use `@/` prefix for clean imports:

```tsx
// ❌ Bad
import Button from '../../../components/ui/Button';
import { formatCurrency } from '../../../utils/format';

// ✅ Good
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/utils/format';
```

## 📝 Naming Conventions

### Files
- **Components**: PascalCase (`JournalForm.tsx`)
- **Hooks**: camelCase with `use` prefix (`useJournals.ts`)
- **Services**: camelCase with `.service` suffix (`journal.service.ts`)
- **Utils**: camelCase (`format.ts`, `validation.ts`)
- **Types**: camelCase (`index.ts`, `form.ts`)

### Exports
- **Default exports**: For main component/function
- **Named exports**: For multiple exports
- **Index files**: Re-export for clean imports

## 🚀 Adding New Features

### 1. Create Types
```tsx
// src/types/index.ts
export interface Contact {
  id: string;
  name: string;
  email: string;
}
```

### 2. Create Service
```tsx
// src/services/api/contact.service.ts
import { BaseApiService } from './base';

class ContactService extends BaseApiService {
  constructor() {
    super('/contacts');
  }
}

export const contactService = new ContactService();
```

### 3. Create Hooks
```tsx
// src/hooks/useContacts.ts
import { useQuery } from '@tanstack/react-query';
import { contactService } from '@/services/api';

export const useContacts = () => {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: () => contactService.getAll(),
  });
};
```

### 4. Create Components
```tsx
// src/components/contacts/ContactList.tsx
import { useContacts } from '@/hooks';

export default function ContactList() {
  const { data: contacts } = useContacts();
  // Component logic
}
```

### 5. Create Page
```tsx
// src/pages/Contacts.tsx
import { ContactList } from '@/components/contacts';

export default function Contacts() {
  return <ContactList />;
}
```

## 🎨 Component Patterns

### Smart vs Presentational Components

**Smart Component (Container):**
```tsx
// src/pages/Journals.tsx
export default function Journals() {
  const { data: journals } = useJournals();
  const { data: accounts } = useAccounts();
  const createMutation = useCreateJournal();

  return (
    <JournalTable 
      journals={journals} 
      accounts={accounts}
      onCreate={createMutation.mutate}
    />
  );
}
```

**Presentational Component:**
```tsx
// src/components/journals/JournalTable.tsx
interface Props {
  journals: Journal[];
  accounts: Account[];
  onCreate: (data: JournalFormData) => void;
}

export default function JournalTable({ journals, accounts, onCreate }: Props) {
  // Pure UI logic
}
```

## 🔐 Best Practices

1. **Use TypeScript**: Define types for all data structures
2. **Use Path Aliases**: Import with `@/` prefix
3. **Separate Concerns**: Keep components, hooks, and services separate
4. **Reuse Components**: Create generic components in `ui/`
5. **Custom Hooks**: Extract data fetching logic into hooks
6. **Error Handling**: Handle errors in services and hooks
7. **Loading States**: Show loading indicators for async operations
8. **Translations**: Use i18n for all user-facing text
9. **Constants**: Define constants in `utils/constants.ts`
10. **Validation**: Use validation utilities for forms

## 📚 Resources

- **React Query**: Data fetching and caching
- **Zustand**: State management
- **i18next**: Internationalization
- **Tailwind CSS**: Styling
- **Lucide React**: Icons
- **Recharts**: Charts and graphs
