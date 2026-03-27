
import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: string | number;
    positive?: boolean;
  };
  colorClass?: string;
}

const StatCard = ({ 
  label, 
  value, 
  icon, 
  trend,
  colorClass = "text-admin-purple"
}: StatCardProps) => {
  return (
    <div className="stat-card">
      <div className="flex justify-between items-start">
        <div>
          <p className="stat-label">{label}</p>
          <p className={`stat-value ${colorClass}`}>{value}</p>
          
          {trend && (
            <div className="flex items-center mt-1">
              <span className={trend.positive ? 'text-green-500' : 'text-red-500'}>
                {trend.positive ? '↑' : '↓'} {trend.value}
              </span>
              <span className="text-xs text-gray-500 ml-1">since last month</span>
            </div>
          )}
        </div>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>
    </div>
  );
};

export default StatCard;
