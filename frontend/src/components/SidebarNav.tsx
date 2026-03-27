
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText,
  BarChart2,
  User,
  PlusCircle,
  Building,
  DollarSign,
  Menu,
  X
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

const SidebarNav = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div 
      className={`bg-admin-dark-blue min-h-screen transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      } flex flex-col`}
    >
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        {!collapsed && (
          <div className="text-white font-bold text-lg">AdminPortal</div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="text-white p-1 rounded hover:bg-gray-700"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <div className="p-3 flex-1 flex flex-col gap-1">
        <SidebarLink to="/admin" icon={LayoutDashboard} collapsed={collapsed}>
          Dashboard
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">EMPLOYEES</div>}
        </div>

        <SidebarLink to="/admin/employees" icon={Users} collapsed={collapsed}>
          Employee Management
        </SidebarLink>

        <SidebarLink to="/admin/register-employee" icon={PlusCircle} collapsed={collapsed}>
          Register Employee
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">MANAGEMENT</div>}
        </div>

        <SidebarLink to="/admin/departments" icon={Building} collapsed={collapsed}>
          Departments
        </SidebarLink>

        <SidebarLink to="/admin/transactions" icon={DollarSign} collapsed={collapsed}>
          Transactions
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">ACCOUNT</div>}
        </div>

        <SidebarLink to="/admin/profile" icon={User} collapsed={collapsed}>
          My Profile
        </SidebarLink>
      </div>
    </div>
  );
};

export default SidebarNav;
