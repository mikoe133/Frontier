# Frontend Scaffold Project

A modern frontend scaffold built with React + TypeScript + Vite, using pnpm monorepo architecture with a complete project structure, configuration, and toolchain.

## Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | React | 19.1.1 |
| Language | TypeScript | 5.9.3 |
| Build Tool | Vite | 7.1.7 |
| UI Library | Ant Design | 5.28.0 |
| State Management | Redux Toolkit + Redux Persist | 2.9.2 / 6.0.0 |
| Routing | React Router DOM | 7.9.5 |
| HTTP Client | Axios | 1.13.2 |
| Styling | Tailwind CSS | 4.1.16 |
| i18n | i18next + react-i18next | 25.6.0 |
| Testing | Vitest + Testing Library | 4.1.5 |
| Local Storage | IndexedDB (idb) | 8.0.3 |
| Mobile Components | React Vant | 3.3.5 |

## Features

### Core

- TypeScript strict mode with `any` type forbidden
- Redux Toolkit state management with multi-backend persistence (localStorage / sessionStorage / IndexedDB)
- Theme switching (light / dark / system) with Ant Design + Tailwind integration
- i18next internationalization (Chinese / English) with automatic browser language detection
- Lazy-loaded routes + Suspense loading states + route-level error boundaries
- Multi-environment configuration (development / production) + environment variable validation
- pnpm monorepo workspace with shared UI and utility packages

### Routing & Error Handling

- All pages lazy-loaded via `React.lazy()` with `<Suspense>` showing a `PageLoading` spinner
- Global `ErrorBoundary` catches render errors; dev mode shows full stack traces
- Route-level `errorElement` handles 404 and runtime errors
- Dedicated `NotFound` 404 page

### HTTP Layer

- Modular Axios wrapper (`src/utils/http/`)
- Request interceptor: auto-injects Bearer Token (supports `skipAuth` for public endpoints)
- Response interceptor: unified error handling, 401 auto-redirect to login, 403/500 toasts
- Normalized error object `AppHttpError` (network / server / config errors)
- `silent` mode to suppress global error toasts

### Authentication

- Redux `authSlice` manages token + user info
- `ProtectedRoute` guard redirects unauthenticated users to `/login`
- Login page with Ant Design Form and validation
- Auto-redirects back to the original page after login

### Messaging

- Ant Design `<App>` component wraps the entire app, providing `message` / `notification` / `modal` context
- `useAppMessage` hook with `success` / `error` / `warning` / `info` shortcuts
- Supports `notify` (notification drawer) and `modal` (dialog)

### Custom Hooks

| Hook | Purpose |
|------|---------|
| `useAppMessage` | Ant Design message / notification / modal |
| `useDebounce` | Value debouncing (search inputs, etc.) |
| `useLocalStorage` | Type-safe localStorage with multi-tab sync |
| `useMediaQuery` | Reactive CSS media query matching |
| `useOnlineStatus` | Browser online/offline status detection |
| `useDocumentTitle` | Dynamic page title, restores on unmount |

### Other

- Offline banner (`OfflineBanner`) shown at the top when the network disconnects
- Environment variable validation (`validateEnv`) throws in dev when required vars are missing
- json-server mock API support
- Strict ESLint rules + React Hooks linting

## Getting Started

> This project uses pnpm for dependency management. Make sure [pnpm](https://pnpm.io/) is installed.

```bash
# Install dependencies (run from the monorepo root)
pnpm install

# Start the dev server (port 5173)
pnpm dev

# Start the mock API server (port 3000)
pnpm mock
```

### All Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm build:dev` | Build for development |
| `pnpm build:prod` | Build for production (explicit) |
| `pnpm preview` | Preview the build output |
| `pnpm lint` | Run linting |
| `pnpm lint:fix` | Run linting with auto-fix |
| `pnpm mock` | Start mock API server |
| `pnpm test` | Run unit tests |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:coverage` | Run tests with coverage report |

## Project Structure

This project is part of a pnpm monorepo:

```
warsaw-v1/                     # monorepo root
├── apps/
│   └── project/               # main application (this project)
├── packages/
│   ├── ui/                    # shared UI component package (myworkspace-ui)
│   └── utils/                 # shared utility package (myworkspace-utils)
├── .husky/                    # Git hooks (Husky)
│   └── pre-commit             # pre-commit lint-staged
└── pnpm-workspace.yaml
```

Main application structure:

```
src/
├── assets/                    # Static assets
├── components/
│   ├── common/                # Common components
│   │   ├── ErrorBoundary.tsx  # Global error boundary
│   │   ├── ErrorFallback.tsx  # Error fallback UI (shows stack in dev)
│   │   ├── PageLoading.tsx    # Page loading spinner (Suspense fallback)
│   │   ├── OfflineBanner.tsx  # Offline notification banner
│   │   ├── ProtectedRoute.tsx # Route guard (auth protection)
│   │   └── LanguageSwitcher.tsx
│   ├── layout/                # Layout components (Layout + OfflineBanner)
│   └── ui/                    # UI components (ThemeProvider)
├── hooks/                     # Custom Hooks
│   ├── useAppMessage.ts       # Ant Design message utility
│   ├── useDebounce.ts         # Value debouncing
│   ├── useLocalStorage.ts     # localStorage wrapper
│   ├── useMediaQuery.ts       # Media query matching
│   ├── useOnlineStatus.ts     # Online status detection
│   └── useDocumentTitle.ts    # Dynamic document title
├── i18n/
│   ├── locales/
│   │   ├── en/                # English translations
│   │   └── zh/                # Chinese translations
│   └── index.ts               # i18n configuration
├── pages/
│   ├── Home/                  # Home page
│   ├── About/                 # About page
│   ├── Login/                 # Login page
│   ├── NotFound/              # 404 page
│   └── App.tsx                # App page component
├── routes/
│   ├── config.tsx             # Route definitions (lazy + Suspense + errorElement)
│   └── index.tsx              # Router entry
├── service/
│   └── initialization.ts      # App initialization and cleanup
├── store/
│   ├── config/                # Persist transform configuration
│   ├── hooks/                 # Store-related hooks
│   ├── slices/
│   │   ├── themeSlice.ts      # Theme state
│   │   └── authSlice.ts       # Auth state (token + user)
│   └── store.ts               # Store configuration
├── test/                      # Test infrastructure
│   ├── setup.ts               # Vitest global setup
│   └── test-utils.tsx         # Custom render with all Providers
├── types/
│   ├── auth.ts                # Auth types (User, AuthState)
│   └── env.d.ts               # Environment variable types
├── utils/
│   ├── http/                  # HTTP module
│   │   ├── types.ts           # API response / error types
│   │   ├── interceptors.ts    # Request & response interceptors
│   │   ├── instance.ts        # Axios instance
│   │   └── index.ts           # Unified export
│   ├── __tests__/             # Utility tests
│   │   └── hash.test.ts
│   ├── env.ts                 # Env validation + type-safe access
│   ├── useAppRequest.ts       # Backward-compatible request interface
│   ├── hash.ts                # SHA256 / bcrypt hashing utilities
│   ├── cleanupOldSessions.ts  # IndexedDB old session cleanup
│   └── getCurrentSessionId.ts # Session ID management
├── App.tsx                    # Root component (ErrorBoundary → ThemeProvider → AntdApp)
├── Global.css                 # Global styles
└── main.tsx                   # Application entry point
```

## Environment Configuration

The project supports multi-environment configuration via `.env` files:

| File | Purpose |
|------|---------|
| `.env` | Base environment variables |
| `.env.production` | Production overrides |

### Key Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_API_BASE_URL` | API base URL | Yes | `/api` |
| `VITE_API_CIRCUIT_URL` | Circuit API URL | No | - |
| `VITE_ENV` | Environment identifier | No | `development` |
| `VITE_APP_TITLE` | Application title | No | `App` |
| `VITE_DEBUG` | Debug mode | No | `false` |
| `VITE_TIMEOUT` | Request timeout (ms) | No | `30000` |

In development, `/api` requests are proxied to `https://mechanical.ai4x.com.cn`.

Use `env.ts` for type-safe environment variable access:

```typescript
import { env, validateEnv } from '@/utils/env';

// Validate at startup (called in main.tsx)
validateEnv();

// Use the type-safe env object
console.log(env.API_BASE_URL); // string
console.log(env.DEBUG);        // boolean
console.log(env.TIMEOUT);      // number
```

## Development Guide

### API Requests

The HTTP module is located at `src/utils/http/` with a full interceptor chain:

```typescript
import useAppRequest from '@/utils/useAppRequest';
// or use the module directly
import useAppRequest from '@/utils/http';

// GET request (token auto-injected)
const response = await useAppRequest.onGet('/api/users', {
  params: { page: 1 },
});

// POST request
const response = await useAppRequest.onPost('/api/users', {
  name: 'John Doe',
  email: 'john@example.com',
});

// Skip auth for public endpoints
const response = await useAppRequest.onPost('/auth/login', data, {
  skipAuth: true,
});

// Silent mode (suppress global error toasts)
const response = await useAppRequest.onGet('/api/check', {
  silent: true,
});
```

### Messaging (useAppMessage)

Must be used inside the `<AntdApp>` wrapper (already configured in App.tsx):

```tsx
import useAppMessage from '@/hooks/useAppMessage';

const MyComponent: React.FC = () => {
  const { success, error, warning, info, notify, modal } = useAppMessage();

  const handleSave = () => {
    success('Saved successfully');
  };

  const handleDelete = () => {
    modal.confirm({
      title: 'Confirm deletion?',
      onOk: () => { /* ... */ },
    });
  };

  const handleNotify = () => {
    notify.open({
      message: 'Notification Title',
      description: 'Notification content here',
    });
  };

  return <button onClick={handleSave}>Save</button>;
};
```

### Auth Guard

Use `ProtectedRoute` in route config to protect pages that require login:

```tsx
import ProtectedRoute from '@/components/common/ProtectedRoute';

// In routes/config.tsx:
{
  element: <ProtectedRoute />,
  children: [
    { path: '/dashboard', element: <Dashboard /> },
    // ... other protected pages
  ],
}
```

Login logic:

```tsx
import { useAppDispatch } from '@/store/store';
import { setCredentials, clearCredentials } from '@/store/slices/authSlice';

// Login
dispatch(setCredentials({ token: 'jwt-token', user: { id: '1', username: 'admin' } }));

// Logout
dispatch(clearCredentials());
```

### Theme System

Themes are managed via Redux with three modes:

- `light` — Light theme
- `dark` — Dark theme
- `system` — Follow OS preference

The ThemeProvider component syncs Ant Design's ConfigProvider and Tailwind's `dark` class.

### Internationalization

Powered by i18next. Translation files are in `src/i18n/locales/`. Detection order: localStorage → browser language.

### Custom Hooks Usage Examples

```typescript
import useDebounce from '@/hooks/useDebounce';
import useLocalStorage from '@/hooks/useLocalStorage';
import useMediaQuery from '@/hooks/useMediaQuery';
import useOnlineStatus from '@/hooks/useOnlineStatus';
import useDocumentTitle from '@/hooks/useDocumentTitle';

// Search debouncing
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 300);

// Persistent storage
const [settings, setSettings] = useLocalStorage('app-settings', { compact: false });

// Responsive breakpoints
const isMobile = useMediaQuery('(max-width: 768px)');

// Network status
const isOnline = useOnlineStatus();

// Dynamic title
useDocumentTitle('User Management - MyApp');
```

## Toolchain

### Git Hooks (Husky + lint-staged)

ESLint auto-fix runs automatically on commit:

```
git commit → Husky pre-commit → lint-staged → eslint --fix (staged .ts/.tsx files only)
```

Configuration in root `package.json`:

```json
{
  "lint-staged": {
    "apps/**/*.{ts,tsx}": ["eslint --fix"]
  }
}
```

### Unit Testing (Vitest)

```bash
pnpm test              # Run all tests
pnpm test:watch        # Watch mode
pnpm test:coverage     # Coverage report
```

A custom test utility at `src/test/test-utils.tsx` wraps all Providers (Redux / ThemeProvider / AntdApp / Router):

```tsx
import { render, screen } from '@/test/test-utils';

test('renders component', () => {
  render(<MyComponent />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
```

## Coding Conventions

- Components: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- `any` type is forbidden
- Page components use `React.lazy()` for lazy loading
- ESLint auto-check on every commit

## Build & Deploy

```bash
# Build for production
pnpm build:prod

# Local preview
pnpm preview:prod
```

### Docker Deployment

```bash
docker build -t mechvision-proj .
docker run -d --name mechvision-proj -p 10000:80 --restart unless-stopped mechvision-proj
```

## License

MIT
