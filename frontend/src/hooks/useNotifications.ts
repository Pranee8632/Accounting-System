
import { useState, useEffect } from 'react';
import { SystemNotification } from '@/types/notification';
import { getNotificationsForRole } from '@/services/notificationService';

export const useNotifications = (userRole: 'Admin' | 'SuperAdmin' | 'TaxAuthority') => {
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);

  useEffect(() => {
    const fetchNotifications = () => {
      const roleNotifications = getNotificationsForRole(userRole);
      setNotifications(roleNotifications);
    };

    fetchNotifications();
    // In a real app, you might want to set up polling or websockets here
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [userRole]);

  return { notifications };
};

