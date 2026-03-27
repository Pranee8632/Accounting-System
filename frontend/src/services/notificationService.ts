
import { SystemNotification } from "@/types/notification";

const sampleNotifications: SystemNotification[] = [
  {
    _id: "1",
    from: "superadmin123",
    fromType: "SuperAdmin",
    targetRoles: ["Admin"],
    subject: "New Policy Update",
    message: "Please review the updated employee policies for this quarter.",
    isResolved: false,
    timestamp: new Date(2025, 3, 15).toISOString()
  },
  {
    _id: "2",
    from: "admin456",
    fromType: "Admin",
    targetRoles: ["SuperAdmin"],
    subject: "Department Budget Request",
    message: "Requesting approval for Q2 department budget allocation.",
    isResolved: true,
    resolvedBy: "superadmin123",
    resolvedByType: "SuperAdmin",
    timestamp: new Date(2025, 3, 16).toISOString()
  },
  {
    _id: "3",
    from: "taxauth789",
    fromType: "TaxAuthority",
    targetRoles: ["Admin", "SuperAdmin"],
    subject: "Tax Filing Deadline",
    message: "Reminder: Monthly tax filing deadline approaching.",
    isResolved: false,
    timestamp: new Date(2025, 3, 17).toISOString()
  }
];

export const getNotificationsForRole = (role: 'Admin' | 'SuperAdmin' | 'TaxAuthority'): SystemNotification[] => {
  return sampleNotifications.filter(notification => 
    notification.targetRoles.includes(role)
  );
};

export const resolveNotification = (id: string, userId: string, userRole: 'Admin' | 'SuperAdmin' | 'TaxAuthority'): SystemNotification | undefined => {
  const notification = sampleNotifications.find(n => n._id === id);
  if (notification && !notification.isResolved) {
    notification.isResolved = true;
    notification.resolvedBy = userId;
    notification.resolvedByType = userRole;
  }
  return notification;
};
