// src/components/layout/Layout.tsx
import { Layout as AntdLayout } from 'antd';
import { Outlet } from 'react-router-dom';
import React from 'react';
import OfflineBanner from '@/components/common/OfflineBanner';

const { Content } = AntdLayout;

const Layout: React.FC = () => {
    return (
        <AntdLayout className="w-screen h-screen flex flex-col !bg-transparent">
            <OfflineBanner />
            <Content className="flex-1">
                <Outlet />
            </Content>
        </AntdLayout>
    );
};

export default Layout;