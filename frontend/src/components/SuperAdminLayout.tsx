
import { useEffect, useState } from 'react';
import SuperAdminSidebarNav from './SuperAdminSidebarNav';
import TopNavbar from './TopNavbar';

interface SuperAdminLayoutProps {
  children: React.ReactNode;
  username?: string;
}

const SuperAdminLayout = ({ children, username = "SuperAdmin" }: SuperAdminLayoutProps) => {
  useEffect(()=>{
    console.log("from superAdminLayout");
  },[])
  return (
    <div className="flex min-h-screen bg-gray-50">
      <SuperAdminSidebarNav />
      <div className="flex-1 flex flex-col">
        <TopNavbar username={username} />
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default SuperAdminLayout;
