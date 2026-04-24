import React from "react";
import "./App.css";
import { App as AntdApp } from 'antd';
import router from './routes';
import { RouterProvider } from 'react-router-dom';
import ThemeProvider from '@/components/ui/ThemeProvider';
import ErrorBoundary from '@/components/common/ErrorBoundary';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AntdApp>
          <RouterProvider router={router} />
        </AntdApp>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
