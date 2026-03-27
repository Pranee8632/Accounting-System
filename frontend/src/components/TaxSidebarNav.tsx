
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  DollarSign, 
  Menu, 
  X,
  FileText,
  BarChart2,
  Search,
  Filter,
  Users,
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

const TaxSidebarNav = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div 
      className={`bg-admin-dark-blue min-h-screen transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      } flex flex-col`}
    >
      <div className="p-4 flex items-center justify-between border-b border-gray-700">
        {!collapsed && (
          <div className="text-white font-bold text-lg">TaxPortal</div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)} 
          className="text-white p-1 rounded hover:bg-gray-700"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <div className="p-3 flex-1 flex flex-col gap-1">
        <SidebarLink to="/tax" icon={LayoutDashboard} collapsed={collapsed}>
          Dashboard
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">TRANSACTIONS</div>}
        </div>

        <SidebarLink to="/tax/transactions" icon={DollarSign} collapsed={collapsed}>
          All Transactions
        </SidebarLink>

        <SidebarLink to="/tax/transactions/filter" icon={Filter} collapsed={collapsed}>
          Filter Transactions
        </SidebarLink>

        <SidebarLink to="/tax/transactions/search" icon={Search} collapsed={collapsed}>
          Search Transactions
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">TAX MANAGEMENT</div>}
        </div>

        <SidebarLink to="/tax/tax-summary" icon={BarChart2} collapsed={collapsed}>
          Tax Summary
        </SidebarLink>

        <SidebarLink to="/tax/add-tax" icon={FileText} collapsed={collapsed}>
          Add Tax Transaction
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">ORGANIZATION</div>}
        </div>

        <SidebarLink to="/tax/departments" icon={Users} collapsed={collapsed}>
          Department List
        </SidebarLink>

        <div className={`mt-4 mb-2 ${collapsed ? 'px-0' : 'px-3'}`}>
          {!collapsed && <div className="text-xs font-semibold text-gray-400">ACCOUNT</div>}
        </div>

        <SidebarLink to="/tax/profile" icon={User} collapsed={collapsed}>
          My Profile
        </SidebarLink>
      </div>
    </div>
  );
};

export default TaxSidebarNav;
