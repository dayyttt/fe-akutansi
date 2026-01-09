# Akuntansi Toki Toki - Frontend

Modern accounting system frontend built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Vite** - Build tool
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Zustand** - State management
- **TanStack Query** - Data fetching & caching
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

The `.env` file is already configured:

```env
VITE_API_URL=http://127.0.0.1:8000/api
VITE_APP_NAME=Akuntansi Toki Toki
```

### 3. Start Development Server

```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

### 4. Make sure Backend is Running

```bash
cd ../accounting-backend
php artisan serve
```

Backend should run on: `http://127.0.0.1:8000`

## Features

### ✅ Implemented

- **Authentication**
  - Login
  - Register
  - Logout
  - Protected routes
  - Token management

- **Dashboard**
  - Statistics cards
  - Recent transactions
  - Quick actions

- **Chart of Accounts**
  - List all accounts
  - Search functionality
  - Account details

- **Layout**
  - Sidebar navigation
  - Top navbar
  - Responsive design

### 🚧 Coming Soon

- Journal Entries
- Invoices
- Contacts
- Reports
- Settings
- Account CRUD operations
- Real-time updates

## Project Structure

```
src/
├── components/
│   └── layout/
│       ├── MainLayout.tsx
│       ├── Sidebar.tsx
│       └── Navbar.tsx
├── pages/
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   └── Accounts.tsx
├── stores/
│   └── authStore.ts
├── lib/
│   ├── axios.ts
│   └── queryClient.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Available Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## API Integration

The app connects to the Laravel backend API:

- Base URL: `http://127.0.0.1:8000/api`
- Authentication: Bearer token (stored in localStorage)
- Auto-redirect to login on 401 errors

## State Management

### Zustand Stores

- **authStore** - Authentication state (user, token, login, logout)

### TanStack Query

- Automatic caching
- Background refetching
- Optimistic updates
- Error handling

## Styling

- **Tailwind CSS** for utility-first styling
- Custom color scheme
- Responsive design
- Dark mode ready (not implemented yet)

## Authentication Flow

1. User enters credentials on Login page
2. API call to `/api/auth/login`
3. Token stored in localStorage
4. User redirected to Dashboard
5. Token included in all API requests
6. Auto-logout on 401 errors

## Development Tips

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `App.tsx`
3. Add menu item in `Sidebar.tsx`

### Adding API Calls

```typescript
import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';

const { data, isLoading } = useQuery({
  queryKey: ['key'],
  queryFn: async () => {
    const response = await api.get('/endpoint');
    return response.data;
  },
});
```

### Adding New Store

```typescript
import { create } from 'zustand';

interface StoreState {
  // state
  // actions
}

export const useStore = create<StoreState>((set) => ({
  // implementation
}));
```

## Troubleshooting

### CORS Error

Make sure backend `.env` has:
```env
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### API Connection Error

1. Check backend is running on port 8000
2. Check `.env` has correct API URL
3. Check network tab in browser DevTools

### Authentication Issues

1. Clear localStorage
2. Check token format in API requests
3. Verify backend authentication endpoints

## Production Build

```bash
npm run build
```

Output will be in `dist/` folder. Deploy to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting

## License

Proprietary - All rights reserved
