
import { useState } from 'react';
import SidebarNav from './SidebarNav';
import TopNavbar from './TopNavbar';

interface AdminLayoutProps {
  children: React.ReactNode;
  username?: string;
}

const AdminLayout = ({ children, username = "Admin User" }: AdminLayoutProps) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <SidebarNav />
      <div className="flex-1 flex flex-col">
        <TopNavbar username={username} />
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
