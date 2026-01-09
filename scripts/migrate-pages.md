# Pages Migration Script

## Manual Migration Steps

### 1. Create Folder Structure

```bash
# Windows PowerShell
New-Item -ItemType Directory -Path "src/pages/auth" -Force
New-Item -ItemType Directory -Path "src/pages/dashboard" -Force
New-Item -ItemType Directory -Path "src/pages/accounting" -Force
New-Item -ItemType Directory -Path "src/pages/transactions" -Force
New-Item -ItemType Directory -Path "src/pages/contacts" -Force
New-Item -ItemType Directory -Path "src/pages/reports" -Force
New-Item -ItemType Directory -Path "src/pages/settings" -Force
```

### 2. Copy Files to New Locations

```bash
# Auth pages
Copy-Item "src/pages/Login.tsx" "src/pages/auth/Login.tsx"
Copy-Item "src/pages/Register.tsx" "src/pages/auth/Register.tsx"

# Dashboard
Copy-Item "src/pages/Dashboard.tsx" "src/pages/dashboard/Dashboard.tsx"

# Accounting
Copy-Item "src/pages/Accounts.tsx" "src/pages/accounting/Accounts.tsx"
Copy-Item "src/pages/Journals.tsx" "src/pages/accounting/Journals.tsx"
```

### 3. Create Index Files

Create `src/pages/auth/index.ts`:
```typescript
export { default as Login } from './Login';
export { default as Register } from './Register';
```

Create `src/pages/dashboard/index.ts`:
```typescript
export { default as Dashboard } from './Dashboard';
```

Create `src/pages/accounting/index.ts`:
```typescript
export { default as Accounts } from './Accounts';
export { default as Journals } from './Journals';
```

### 4. Update App.tsx Imports

```typescript
// Before
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import Journals from './pages/Journals';

// After
import { Login, Register } from './pages/auth';
import { Dashboard } from './pages/dashboard';
import { Accounts, Journals } from './pages/accounting';
```

### 5. Test Application

```bash
npm run dev
```

Test all routes:
- /login
- /register
- /
- /accounts
- /journals

### 6. Remove Old Files (After Testing)

```bash
# Only after confirming everything works!
Remove-Item "src/pages/Login.tsx"
Remove-Item "src/pages/Register.tsx"
Remove-Item "src/pages/Dashboard.tsx"
Remove-Item "src/pages/Accounts.tsx"
Remove-Item "src/pages/Journals.tsx"
```

## Rollback Plan

If something breaks:

```bash
# Restore from git
git checkout src/pages/
git checkout src/App.tsx
```

## Verification Checklist

- [ ] All pages load without errors
- [ ] Navigation works correctly
- [ ] No console errors
- [ ] TypeScript compiles successfully
- [ ] All routes accessible
- [ ] Authentication flow works
- [ ] Protected routes work
