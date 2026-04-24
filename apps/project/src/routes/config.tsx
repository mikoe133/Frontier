import type { RouteObject } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { isRouteErrorResponse, useRouteError, Link } from 'react-router-dom';
import { Button, Result } from 'antd';
import { useTranslation } from 'react-i18next';
import PageLoading from '@/components/common/PageLoading';

const Layout = lazy(() => import('@/components/layout/Layout'));
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Index = lazy(() => import('@/pages/App'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Login = lazy(() => import('@/pages/Login'));

function RouteErrorFallback() {
  const error = useRouteError();
  const { t } = useTranslation();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div className="flex items-center justify-center w-full h-screen">
        <Result
          status="404"
          title="404"
          subTitle={t('notFound.subtitle')}
          extra={
            <Link to="/">
              <Button type="primary">{t('notFound.backHome')}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center w-full h-screen">
      <Result
        status="error"
        title={t('error.title')}
        subTitle={t('error.subtitle')}
        extra={
          <Button type="primary" onClick={() => window.location.reload()}>
            {t('error.reload')}
          </Button>
        }
      />
    </div>
  );
}

const routes: RouteObject[] = [
  {
    path: '/login',
    element: (
      <Suspense fallback={<PageLoading />}>
        <Login />
      </Suspense>
    ),
  },
  {
    path: '/',
    element: (
      <Suspense fallback={<PageLoading />}>
        <Layout />
      </Suspense>
    ),
    errorElement: <RouteErrorFallback />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PageLoading />}>
            <Index />
          </Suspense>
        ),
      },
      {
        path: '/home',
        element: (
          <Suspense fallback={<PageLoading />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: '/about',
        element: (
          <Suspense fallback={<PageLoading />}>
            <About />
          </Suspense>
        ),
      },
      {
        path: '*',
        element: (
          <Suspense fallback={<PageLoading />}>
            <NotFound />
          </Suspense>
        ),
      },
    ],
  },
];

export default routes;
