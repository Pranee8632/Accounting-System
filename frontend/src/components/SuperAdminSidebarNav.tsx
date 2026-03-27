import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Shield,
  Building,
  DollarSign, 
  Menu, 
  X,
  FileText,
  User
} from 'lucide-react';

interface SidebarLinkProps {
  to: string;
  icon: React.ElementType;
  children: React.ReactNode;
  collapsed?: boolean;
}

const SidebarLink = ({ to, icon: Icon, children, collapsed = false }: SidebarLinkProps) => {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => 
        `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`
      }
    >
      <Icon size={20} />
      {!collapsed && <span>{children}</span>}
    </NavLink>
  );
};

const SuperAdminSidebarNav = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`bg-admin-dark-blue min-h-screen transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    } flex flex-col`}>
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        {!collapsed && (
          <div className="text-white font-bold text-lg">SuperAdmin Portal</div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="text-white p-1 rounded hover:bg-gray-700"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <div className="p-3 flex-1 flex flex-col gap-1">
        <SidebarLink to="/superadmin" icon={LayoutDashboard} collapsed={collapsed}>
          Dashboard
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">USER MANAGEMENT</div>}
        </div>

        <SidebarLink to="/superadmin/users" icon={Users} collapsed={collapsed}>
          Manage Users
        </SidebarLink>

        <SidebarLink to="/superadmin/add-admin" icon={Shield} collapsed={collapsed}>
          Add Admin
        </SidebarLink>

        <SidebarLink to="/superadmin/add-tax-authority" icon={Shield} collapsed={collapsed}>
          Add Tax Authority
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">ORGANIZATION</div>}
        </div>

        <SidebarLink to="/superadmin/departments" icon={Building} collapsed={collapsed}>
          Departments
        </SidebarLink>

        <SidebarLink to="/superadmin/employees" icon={Users} collapsed={collapsed}>
          Employees
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">FINANCE</div>}
        </div>

        <SidebarLink to="/superadmin/transactions" icon={DollarSign} collapsed={collapsed}>
          Transactions
        </SidebarLink>

        <SidebarLink to="/superadmin/reports" icon={FileText} collapsed={collapsed}>
          Reports
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">ACCOUNT</div>}
        </div>

        <SidebarLink to="/superadmin/profile" icon={User} collapsed={collapsed}>
          My Profile
        </SidebarLink>
      </div>
    </div>
  );
};

export default SuperAdminSidebarNav;
