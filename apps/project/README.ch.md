# 前端脚手架项目

基于 React + TypeScript + Vite 的现代化前端脚手架，采用 pnpm monorepo 架构，包含完整的项目结构、配置和工具链。

## 技术栈

| 分类 | 技术 | 版本 |
|------|------|------|
| 框架 | React | 19.1.1 |
| 语言 | TypeScript | 5.9.3 |
| 构建工具 | Vite | 7.1.7 |
| UI 组件库 | Ant Design | 5.28.0 |
| 状态管理 | Redux Toolkit + Redux Persist | 2.9.2 / 6.0.0 |
| 路由 | React Router DOM | 7.9.5 |
| HTTP 请求 | Axios | 1.13.2 |
| 样式 | Tailwind CSS | 4.1.16 |
| 国际化 | i18next + react-i18next | 25.6.0 |
| 单元测试 | Vitest + Testing Library | 4.1.5 |
| 本地存储 | IndexedDB (idb) | 8.0.3 |
| 移动端组件 | React Vant | 3.3.5 |

## 功能特性

### 核心能力

- TypeScript 严格模式，禁止使用 `any`
- Redux Toolkit 状态管理 + 多后端持久化（localStorage / sessionStorage / IndexedDB）
- 主题切换（浅色 / 深色 / 跟随系统），Ant Design + Tailwind 联动
- i18next 国际化（中文 / 英文），自动检测浏览器语言
- 路由懒加载 + Suspense 加载态 + 路由级错误边界
- 多环境配置（development / production）+ 环境变量校验
- pnpm monorepo 工作区，共享 UI 和工具包

### 路由与错误处理

- 所有页面 `React.lazy()` 懒加载，配合 `<Suspense>` 显示 `PageLoading` 加载动画
- 全局 `ErrorBoundary` 捕获渲染异常，开发环境展示错误堆栈
- 路由级 `errorElement` 处理 404 与运行时错误
- 独立 `NotFound` 404 页面

### HTTP 层

- 模块化 Axios 封装（`src/utils/http/`）
- 请求拦截器：自动注入 Bearer Token（支持 `skipAuth` 跳过公开接口）
- 响应拦截器：统一错误处理，401 自动跳转登录，403/500 提示
- 规范化错误对象 `AppHttpError`（网络错误 / 服务器错误 / 请求配置错误）
- 支持 `silent` 静默模式，不弹出全局错误提示

### 认证系统

- Redux `authSlice` 管理 token + 用户信息
- `ProtectedRoute` 路由守卫，未登录自动重定向到 `/login`
- 登录页使用 Ant Design Form，支持表单验证
- 登录成功后自动回跳到来源页面

### 消息通知

- Ant Design `<App>` 组件包裹全局，提供 `message` / `notification` / `modal` 上下文
- `useAppMessage` Hook 封装，支持 `success` / `error` / `warning` / `info` 快捷调用
- 支持 `notify`（通知栏）和 `modal`（对话框）

### 自定义 Hooks

| Hook | 用途 |
|------|------|
| `useAppMessage` | Ant Design 消息/通知/对话框 |
| `useDebounce` | 值防抖（搜索输入等场景） |
| `useLocalStorage` | 类型安全的 localStorage 读写，支持多 tab 同步 |
| `useMediaQuery` | 响应式 CSS 媒体查询匹配 |
| `useOnlineStatus` | 浏览器在线/离线状态检测 |
| `useDocumentTitle` | 动态设置页面标题，卸载时恢复 |

### 其他

- 离线提示横幅（`OfflineBanner`），网络断开时顶部展示
- 环境变量校验工具（`validateEnv`），开发环境缺失必填变量时抛错
- json-server Mock API 支持
- ESLint 严格规则 + React Hooks 检查

## 快速开始

> 本项目使用 pnpm 管理依赖，请确保已安装 [pnpm](https://pnpm.io/)。

```bash
# 安装依赖（在 monorepo 根目录执行）
pnpm install

# 启动开发服务器（端口 5173）
pnpm dev

# 启动 Mock API 服务器（端口 3000）
pnpm mock
```

### 全部脚本

| 脚本 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产环境 |
| `pnpm build:dev` | 构建开发环境 |
| `pnpm build:prod` | 构建生产环境（显式指定） |
| `pnpm preview` | 预览构建结果 |
| `pnpm lint` | 代码检查 |
| `pnpm lint:fix` | 代码检查并自动修复 |
| `pnpm mock` | 启动 Mock API 服务器 |
| `pnpm test` | 运行单元测试 |
| `pnpm test:watch` | 监听模式运行测试 |
| `pnpm test:coverage` | 运行测试并输出覆盖率报告 |

## 项目结构

本项目是 pnpm monorepo 的一部分：

```
warsaw-v1/                     # monorepo 根目录
├── apps/
│   └── project/               # 主应用（本项目）
├── packages/
│   ├── ui/                    # 共享 UI 组件包 (myworkspace-ui)
│   └── utils/                 # 共享工具函数包 (myworkspace-utils)
├── .husky/                    # Git hooks（Husky）
│   └── pre-commit             # 提交前自动 lint-staged
└── pnpm-workspace.yaml
```

主应用结构：

```
src/
├── assets/                    # 静态资源
├── components/
│   ├── common/                # 通用组件
│   │   ├── ErrorBoundary.tsx  # 全局错误边界
│   │   ├── ErrorFallback.tsx  # 错误回退 UI（dev 环境显示堆栈）
│   │   ├── PageLoading.tsx    # 页面加载动画（Suspense fallback）
│   │   ├── OfflineBanner.tsx  # 离线提示横幅
│   │   ├── ProtectedRoute.tsx # 路由守卫（认证保护）
│   │   └── LanguageSwitcher.tsx
│   ├── layout/                # 布局组件（Layout + OfflineBanner）
│   └── ui/                    # UI 组件（ThemeProvider）
├── hooks/                     # 自定义 Hooks
│   ├── useAppMessage.ts       # Ant Design 消息工具
│   ├── useDebounce.ts         # 值防抖
│   ├── useLocalStorage.ts     # localStorage 封装
│   ├── useMediaQuery.ts       # 媒体查询
│   ├── useOnlineStatus.ts     # 在线状态
│   └── useDocumentTitle.ts    # 动态标题
├── i18n/
│   ├── locales/
│   │   ├── en/                # 英文翻译
│   │   └── zh/                # 中文翻译
│   └── index.ts               # i18n 配置
├── pages/
│   ├── Home/                  # 首页
│   ├── About/                 # 关于页
│   ├── Login/                 # 登录页
│   ├── NotFound/              # 404 页面
│   └── App.tsx                # App 页面组件
├── routes/
│   ├── config.tsx             # 路由定义（懒加载 + Suspense + errorElement）
│   └── index.tsx              # 路由入口
├── service/
│   └── initialization.ts      # 应用初始化与清理
├── store/
│   ├── config/                # 持久化变换配置
│   ├── hooks/                 # Store 相关 hooks
│   ├── slices/
│   │   ├── themeSlice.ts      # 主题状态
│   │   └── authSlice.ts       # 认证状态（token + user）
│   └── store.ts               # Store 配置
├── test/                      # 测试基础设施
│   ├── setup.ts               # Vitest 全局设置
│   └── test-utils.tsx         # 自定义 render（含所有 Provider）
├── types/
│   ├── auth.ts                # 认证类型（User, AuthState）
│   └── env.d.ts               # 环境变量类型
├── utils/
│   ├── http/                  # HTTP 模块
│   │   ├── types.ts           # API 响应 / 错误类型
│   │   ├── interceptors.ts    # 请求 & 响应拦截器
│   │   ├── instance.ts        # Axios 实例
│   │   └── index.ts           # 统一导出
│   ├── __tests__/             # 工具函数测试
│   │   └── hash.test.ts
│   ├── env.ts                 # 环境变量校验 + 类型安全访问
│   ├── useAppRequest.ts       # 向后兼容的请求接口
│   ├── hash.ts                # SHA256 / bcrypt 哈希工具
│   ├── cleanupOldSessions.ts  # IndexedDB 旧会话清理
│   └── getCurrentSessionId.ts # 会话 ID 管理
├── App.tsx                    # 根组件（ErrorBoundary → ThemeProvider → AntdApp）
├── Global.css                 # 全局样式
└── main.tsx                   # 应用入口
```

## 环境配置

项目通过 `.env` 文件支持多环境配置：

| 文件 | 用途 |
|------|------|
| `.env` | 基础环境变量 |
| `.env.production` | 生产环境覆盖 |

### 主要环境变量

| 变量名 | 描述 | 必填 | 默认值 |
|--------|------|------|--------|
| `VITE_API_BASE_URL` | API 基础 URL | 是 | `/api` |
| `VITE_API_CIRCUIT_URL` | 电路 API URL | 否 | - |
| `VITE_ENV` | 环境标识 | 否 | `development` |
| `VITE_APP_TITLE` | 应用标题 | 否 | `App` |
| `VITE_DEBUG` | 调试模式 | 否 | `false` |
| `VITE_TIMEOUT` | 请求超时（毫秒） | 否 | `30000` |

开发环境下，`/api` 请求会代理到 `https://mechanical.ai4x.com.cn`。

可通过 `env.ts` 获取类型安全的环境变量：

```typescript
import { env, validateEnv } from '@/utils/env';

// 启动时校验（main.tsx 中调用）
validateEnv();

// 使用类型安全的 env 对象
console.log(env.API_BASE_URL); // string
console.log(env.DEBUG);        // boolean
console.log(env.TIMEOUT);      // number
```

## 开发指南

### API 请求

HTTP 模块位于 `src/utils/http/`，提供完整的拦截器链：

```typescript
import useAppRequest from '@/utils/useAppRequest';
// 或直接使用模块
import useAppRequest from '@/utils/http';

// GET 请求（自动携带 token）
const response = await useAppRequest.onGet('/api/users', {
  params: { page: 1 },
});

// POST 请求
const response = await useAppRequest.onPost('/api/users', {
  name: 'John Doe',
  email: 'john@example.com',
});

// 跳过认证的公开接口
const response = await useAppRequest.onPost('/auth/login', data, {
  skipAuth: true,
});

// 静默模式（不弹出全局错误提示）
const response = await useAppRequest.onGet('/api/check', {
  silent: true,
});
```

### 消息通知（useAppMessage）

必须在 `<AntdApp>` 包裹内使用（App.tsx 已配置）：

```tsx
import useAppMessage from '@/hooks/useAppMessage';

const MyComponent: React.FC = () => {
  const { success, error, warning, info, notify, modal } = useAppMessage();

  const handleSave = () => {
    success('保存成功');
  };

  const handleDelete = () => {
    modal.confirm({
      title: '确认删除？',
      onOk: () => { /* ... */ },
    });
  };

  const handleNotify = () => {
    notify.open({
      message: '通知标题',
      description: '通知内容描述',
    });
  };

  return <button onClick={handleSave}>保存</button>;
};
```

### 认证守卫

在路由配置中使用 `ProtectedRoute` 保护需要登录的页面：

```tsx
import ProtectedRoute from '@/components/common/ProtectedRoute';

// 在 routes/config.tsx 中：
{
  element: <ProtectedRoute />,
  children: [
    { path: '/dashboard', element: <Dashboard /> },
    // ... 其他需要登录的页面
  ],
}
```

登录逻辑：

```tsx
import { useAppDispatch } from '@/store/store';
import { setCredentials, clearCredentials } from '@/store/slices/authSlice';

// 登录
dispatch(setCredentials({ token: 'jwt-token', user: { id: '1', username: 'admin' } }));

// 登出
dispatch(clearCredentials());
```

### 主题系统

主题通过 Redux 管理，支持三种模式：

- `light` — 浅色主题
- `dark` — 深色主题
- `system` — 跟随系统偏好

ThemeProvider 组件同步 Ant Design ConfigProvider 和 Tailwind `dark` class。

### 国际化

使用 i18next，翻译文件位于 `src/i18n/locales/`。检测顺序：localStorage → 浏览器语言。

### 自定义 Hooks 使用示例

```typescript
import useDebounce from '@/hooks/useDebounce';
import useLocalStorage from '@/hooks/useLocalStorage';
import useMediaQuery from '@/hooks/useMediaQuery';
import useOnlineStatus from '@/hooks/useOnlineStatus';
import useDocumentTitle from '@/hooks/useDocumentTitle';

// 搜索防抖
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 300);

// 持久化存储
const [settings, setSettings] = useLocalStorage('app-settings', { compact: false });

// 响应式断点
const isMobile = useMediaQuery('(max-width: 768px)');

// 网络状态
const isOnline = useOnlineStatus();

// 动态标题
useDocumentTitle('用户管理 - MyApp');
```

## 工具链

### Git Hooks（Husky + lint-staged）

提交代码时自动运行 ESLint 修复：

```
git commit → Husky pre-commit → lint-staged → eslint --fix（仅对暂存的 .ts/.tsx 文件）
```

配置位于 `package.json`（根目录）：

```json
{
  "lint-staged": {
    "apps/**/*.{ts,tsx}": ["eslint --fix"]
  }
}
```

### 单元测试（Vitest）

```bash
pnpm test              # 运行全部测试
pnpm test:watch        # 监听模式
pnpm test:coverage     # 覆盖率报告
```

测试工具包已封装 `src/test/test-utils.tsx`，自带所有 Provider（Redux / ThemeProvider / AntdApp / Router）：

```tsx
import { render, screen } from '@/test/test-utils';

test('renders component', () => {
  render(<MyComponent />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
```

## 代码规范

- 组件命名：PascalCase
- 函数命名：camelCase
- 常量命名：UPPER_SNAKE_CASE
- 禁止使用 `any` 类型
- 页面组件使用 `React.lazy()` 懒加载
- 提交前自动 ESLint 检查

## 构建部署

```bash
# 构建生产版本
pnpm build:prod

# 本地预览
pnpm preview:prod
```

### Docker 部署

```bash
docker build -t mechvision-proj .
docker run -d --name mechvision-proj -p 10000:80 --restart unless-stopped mechvision-proj
```

## 许可证

MIT
