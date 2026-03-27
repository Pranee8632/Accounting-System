
import { useState } from 'react';
import TaxSidebarNav from './TaxSidebarNav';
import TopNavbar from './TopNavbar';

interface TaxAuthorityLayoutProps {
  children: React.ReactNode;
  username?: string;
}

const TaxAuthorityLayout = ({ children, username = "Tax Authority User" }: TaxAuthorityLayoutProps) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <TaxSidebarNav />
      <div className="flex-1 flex flex-col">
        <TopNavbar username={username} />
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default TaxAuthorityLayout;
