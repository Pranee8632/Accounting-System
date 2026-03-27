
export interface SystemNotification {
  _id: string;
  from: string;
  fromType: 'Admin' | 'SuperAdmin' | 'TaxAuthority';
  targetRoles: Array<'Admin' | 'SuperAdmin' | 'TaxAuthority'>;
  subject: string;
  message: string;
  isResolved: boolean;
  resolvedBy?: string;
  resolvedByType?: 'Admin' | 'SuperAdmin' | 'TaxAuthority';
  timestamp: string;
}
