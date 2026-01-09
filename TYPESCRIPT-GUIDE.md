# TypeScript Best Practices

## Type-Only Imports

Ketika `verbatimModuleSyntax` diaktifkan di TypeScript, Anda harus menggunakan `type` import untuk type-only imports.

### ❌ Salah
```tsx
import { Journal } from '@/types';
import { JournalFormData } from '@/types/form';
```

### ✅ Benar
```tsx
import type { Journal } from '@/types';
import type { JournalFormData } from '@/types/form';
```

### Mixed Imports
Jika Anda mengimpor types dan values dari module yang sama:

```tsx
// ❌ Salah
import { ICON_STROKE, Journal } from '@/utils';

// ✅ Benar - Pisahkan type dan value imports
import type { Journal } from '@/types';
import { ICON_STROKE } from '@/utils/constants';

// ✅ Benar - Atau gunakan inline type
import { ICON_STROKE, type Journal } from '@/utils';
```

## Mengapa Ini Penting?

1. **Performance**: Type-only imports dihapus saat compile, mengurangi bundle size
2. **Clarity**: Jelas membedakan antara types dan runtime values
3. **Build Optimization**: Membantu bundler mengoptimalkan output

## Kapan Menggunakan `type` Import?

Gunakan `type` import untuk:
- ✅ Interfaces
- ✅ Type aliases
- ✅ Enums (jika hanya digunakan sebagai type)
- ✅ Class types (jika tidak diinstansiasi)

Jangan gunakan `type` import untuk:
- ❌ Functions
- ❌ Constants
- ❌ Classes (jika diinstansiasi)
- ❌ React components

## Contoh Lengkap

```tsx
// Types only
import type { User, Account, Journal } from '@/types';
import type { JournalFormData } from '@/types/form';

// Values only
import { formatCurrency, formatDate } from '@/utils/format';
import { ICON_STROKE, COLORS } from '@/utils/constants';

// React components (values)
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

// React hooks (values)
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

// Services (values)
import { journalService } from '@/services/api';

// Mixed - inline type
import { useTranslation, type TFunction } from 'react-i18next';
```

## Interface vs Type Alias

### Interface (Preferred untuk object shapes)
```tsx
interface User {
  id: string;
  name: string;
  email: string;
}

// Dapat di-extend
interface Admin extends User {
  role: 'admin';
}
```

### Type Alias (Untuk unions, intersections, primitives)
```tsx
type Status = 'draft' | 'posted' | 'voided';
type ID = string | number;
type UserWithRole = User & { role: string };
```

## Generic Types

```tsx
// API Response wrapper
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Usage
const response: ApiResponse<User> = await api.get('/user');
const journals: ApiResponse<Journal[]> = await api.get('/journals');
```

## Utility Types

TypeScript menyediakan utility types yang berguna:

```tsx
// Partial - semua properties optional
type PartialUser = Partial<User>;

// Required - semua properties required
type RequiredUser = Required<User>;

// Pick - pilih properties tertentu
type UserBasic = Pick<User, 'id' | 'name'>;

// Omit - exclude properties tertentu
type UserWithoutEmail = Omit<User, 'email'>;

// Record - object dengan keys dan values tertentu
type UserMap = Record<string, User>;
```

## Type Guards

```tsx
// Type guard function
function isJournal(obj: any): obj is Journal {
  return obj && typeof obj.journal_number === 'string';
}

// Usage
if (isJournal(data)) {
  // TypeScript knows data is Journal here
  console.log(data.journal_number);
}
```

## Const Assertions

```tsx
// Without const assertion
const colors = {
  primary: '#10b981',
  secondary: '#1E293B',
}; // Type: { primary: string; secondary: string; }

// With const assertion
const colors = {
  primary: '#10b981',
  secondary: '#1E293B',
} as const; // Type: { readonly primary: '#10b981'; readonly secondary: '#1E293B'; }
```

## Function Types

```tsx
// Function type
type OnSubmit = (data: JournalFormData) => void;
type OnError = (error: Error) => Promise<void>;

// Function with generics
type Mapper<T, U> = (item: T) => U;

// Usage in component props
interface FormProps {
  onSubmit: OnSubmit;
  onError?: OnError;
}
```

## React Component Types

```tsx
// Functional component with props
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary' }) => {
  return <button onClick={onClick}>{children}</button>;
};

// Or without React.FC (preferred)
function Button({ children, onClick, variant = 'primary' }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}
```

## Event Types

```tsx
// Form events
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

// Input events
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

// Click events
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log('Clicked');
};
```

## Async/Await Types

```tsx
// Async function return type
async function fetchUser(id: string): Promise<User> {
  const response = await api.get(`/users/${id}`);
  return response.data;
}

// With error handling
async function fetchUserSafe(id: string): Promise<User | null> {
  try {
    const response = await api.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
```

## Tips

1. **Aktifkan strict mode** di tsconfig.json
2. **Hindari `any`** - gunakan `unknown` jika type tidak diketahui
3. **Gunakan type inference** - biarkan TypeScript infer types jika memungkinkan
4. **Dokumentasi dengan JSDoc** untuk complex types
5. **Consistent naming** - PascalCase untuk types/interfaces

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
