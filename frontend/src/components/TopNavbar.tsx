
import React, { useState } from 'react';
import { useLocation, NavLink } from 'react-router-dom';
import { Bell, User, ChevronDown, BarChart2, DollarSign, FileText, Search, Users, ClipboardCheck, Calendar } from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NotificationDrawer } from './NotificationDrawer';
import { NotificationDialog } from './NotificationDialog';
import { SendNotification } from './SendNotification';
import { useNotifications } from '@/hooks/useNotifications';
import { SystemNotification } from '@/types/notification';
import { resolveNotification } from '@/services/notificationService';

interface TopNavbarProps {
  username?: string;
}

const TopNavbar = ({ username = "User" }: TopNavbarProps) => {
  const [selectedNotification, setSelectedNotification] = useState<SystemNotification | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const location = useLocation();
  
  // Determine user role based on route
  const handleLogout = ()=>{
    document.cookie = "jwt=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    window.location.reload();
  }
  const isTaxAuthority = location.pathname.startsWith('/tax');
  const isAdmin = location.pathname.startsWith('/admin');
  const isSuperAdmin = !isTaxAuthority && !isAdmin;
  
  const userRole = isSuperAdmin ? 'SuperAdmin' : (isTaxAuthority ? 'TaxAuthority' : 'Admin');
  
  const { notifications } = useNotifications(userRole);
  const unreadCount = notifications.filter(n => !n.isResolved).length;

  const handleNotificationClick = (notification: SystemNotification) => {
    setSelectedNotification(notification);
    setIsDialogOpen(true);
  };

  const handleResolve = async (id: string) => {
    try {
      // In a real app, this would be an API call
      const resolved = await resolveNotification(id, "currentUserId", userRole);
      // Since we're using a hook that manages the notifications state,
      // we don't need to update the state manually here
    } catch (error) {
      console.error('Error resolving notification:', error);
    }
  };

  const handleSendNotification = async (data: { subject: string; message: string; targetRoles: string[] }) => {
    try {
      // API call would go here
      console.log('Sending notification:', data);
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  return (
    <div className="bg-white border-b h-16 px-4 flex items-center justify-between">
      <div className="flex items-center space-x-8">
        {isTaxAuthority ? (
          // Tax Authority Navigation Links
          <>
            <NavLink to={`${location.pathname.split('/tax')[0]}/tax`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <BarChart2 size={20} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to={`${location.pathname.split('/tax')[0]}/tax/transactions`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <DollarSign size={20} />
              <span>Transactions</span>
            </NavLink>
            <NavLink to={`${location.pathname.split('/tax')[0]}/tax/tax-summary`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <FileText size={20} />
              <span>Tax Summary</span>
            </NavLink>
            <NavLink to={`${location.pathname.split('/tax')[0]}/tax/transactions/search`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <Search size={20} />
              <span>Search</span>
            </NavLink>
          </>
        ) : (
          // Admin Navigation Links
          <>
            <NavLink to={`${location.pathname.split('/admin')[0]}/admin`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <BarChart2 size={20} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to={`${location.pathname.split('/admin')[0]}/admin/employees`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <Users size={20} />
              <span>Employees</span>
            </NavLink>
            <NavLink to={`${location.pathname.split('/admin')[0]}/admin/attendance`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <ClipboardCheck size={20} />
              <span>Attendance</span>
            </NavLink>
            <NavLink to={`${location.pathname.split('/admin')[0]}/admin/leave-approval`} className="hidden md:flex items-center gap-2 hover:text-admin-purple transition-colors">
              <Calendar size={20} />
              <span>Leave</span>
            </NavLink>
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        <SendNotification userRole={userRole} onSend={handleSendNotification} />
        <NotificationDrawer
          notifications={notifications}
          onNotificationClick={handleNotificationClick}
          unreadCount={unreadCount}
        />
        <NotificationDialog
          notification={selectedNotification}
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          onResolve={handleResolve}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 cursor-pointer">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-admin-purple text-white">
                  {username.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="hidden md:inline font-medium">{username}</span>
              <ChevronDown size={16} />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <button onClick={handleLogout}>
                Logout
              </button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default TopNavbar;
