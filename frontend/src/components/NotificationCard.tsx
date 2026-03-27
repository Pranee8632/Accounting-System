
import { SystemNotification } from '@/types/notification';
import { formatDistanceToNow } from 'date-fns';
import { CheckCircle2 } from 'lucide-react';
import { Card } from './ui/card';
import { cn } from '@/lib/utils';

interface NotificationCardProps {
  notification: SystemNotification;
  onClick: () => void;
}

export const NotificationCard = ({ notification, onClick }: NotificationCardProps) => {
  return (
    <Card 
      className={cn(
        "p-4 cursor-pointer hover:bg-gray-50 transition-colors",
        !notification.isResolved && "border-l-4 border-l-blue-500"
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="font-semibold text-sm">{notification.subject}</h4>
          <p className="text-sm text-gray-500 line-clamp-2">{notification.message}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-gray-400">
              {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
            </span>
            {notification.isResolved && (
              <div className="flex items-center gap-1 text-xs text-green-600">
                <CheckCircle2 className="h-3 w-3" />
                <span>Resolved by {notification.resolvedByType}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};
