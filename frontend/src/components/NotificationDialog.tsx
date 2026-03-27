
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SystemNotification } from "@/types/notification";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle2 } from "lucide-react";

interface NotificationDialogProps {
  notification: SystemNotification | null;
  isOpen: boolean;
  onClose: () => void;
  onResolve: (id: string) => void;
}

export const NotificationDialog = ({
  notification,
  isOpen,
  onClose,
  onResolve,
}: NotificationDialogProps) => {
  if (!notification) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{notification.subject}</DialogTitle>
          <DialogDescription className="flex items-center gap-2">
            From: {notification.fromType}
            <span className="text-gray-400">•</span>
            {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{notification.message}</p>
        </div>
        <DialogFooter className="flex items-center justify-between">
          {notification.isResolved ? (
            <div className="flex items-center gap-1 text-green-600">
              <CheckCircle2 className="h-4 w-4" />
              <span>Resolved by {notification.resolvedByType}</span>
            </div>
          ) : (
            <Button onClick={() => onResolve(notification._id)}>
              Mark as Resolved
            </Button>
          )}
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
