import { useState } from "react";
import {
  Bell,
  X,
  Menu,
  Heart,
  AlertCircle,
  CheckCircle,
  Clock,
} from "lucide-react";

export interface Notification {
  id: string;
  type: "menu" | "donation" | "payment" | "system";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

interface NotificationCenterProps {
  notifications?: Notification[];
  onNotificationClick?: (notification: Notification) => void;
}

const defaultNotifications: Notification[] = [
  {
    id: "1",
    type: "menu",
    title: "Menu Updated",
    message: "Today's menu has been updated with new dishes",
    timestamp: new Date(Date.now() - 3600000),
    read: false,
    actionUrl: "/student-dashboard",
  },
  {
    id: "2",
    type: "donation",
    title: "Food Donation Ready",
    message: "5 portions of Paneer Tikka are ready for NGO pickup",
    timestamp: new Date(Date.now() - 7200000),
    read: false,
    actionUrl: "/organization-dashboard",
  },
  {
    id: "3",
    type: "payment",
    title: "Payment Reminder",
    message: "Your monthly payment is due on 5th of next month",
    timestamp: new Date(Date.now() - 86400000),
    read: true,
  },
  {
    id: "4",
    type: "system",
    title: "Trial Ending Soon",
    message: "Your 7-day free trial expires in 2 days",
    timestamp: new Date(Date.now() - 172800000),
    read: true,
  },
];

export default function NotificationCenter({
  notifications = defaultNotifications,
  onNotificationClick,
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localNotifications, setLocalNotifications] = useState(notifications);

  const unreadCount = localNotifications.filter((n) => !n.read).length;

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    setLocalNotifications(
      localNotifications.map((n) =>
        n.id === notification.id ? { ...n, read: true } : n,
      ),
    );

    if (onNotificationClick) {
      onNotificationClick(notification);
    }

    if (notification.actionUrl) {
      window.location.href = notification.actionUrl;
    }
  };

  const handleClearAll = () => {
    setLocalNotifications([]);
    setIsOpen(false);
  };

  const handleMarkAllAsRead = () => {
    setLocalNotifications(
      localNotifications.map((n) => ({ ...n, read: true })),
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "menu":
        return <Menu className="w-5 h-5 text-primary" />;
      case "donation":
        return <Heart className="w-5 h-5 text-red-500" />;
      case "payment":
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case "system":
        return <Clock className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 1) {
      const minutes = Math.floor(diff / 60000);
      return minutes <= 0 ? "Just now" : `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else if (days < 7) {
      return `${days}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-foreground hover:bg-gray-100 rounded-lg transition"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 bg-red-500 text-white rounded-full text-xs font-bold">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <div className="absolute right-0 top-12 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 max-h-[500px] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between rounded-t-xl">
            <div>
              <h3 className="font-bold text-foreground">Notifications</h3>
              {unreadCount > 0 && (
                <p className="text-xs text-gray-600">
                  {unreadCount} new notification{unreadCount !== 1 ? "s" : ""}
                </p>
              )}
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-100 rounded-lg transition"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Notifications List */}
          {localNotifications.length > 0 ? (
            <>
              <div className="divide-y divide-gray-200">
                {localNotifications.map((notification) => (
                  <button
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`w-full text-left p-4 hover:bg-gray-50 transition ${
                      !notification.read ? "bg-primary/5" : ""
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="flex-shrink-0">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-foreground text-sm">
                            {notification.title}
                          </p>
                          {!notification.read && (
                            <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-1.5" />
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          {formatTime(notification.timestamp)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-3 rounded-b-xl flex gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllAsRead}
                    className="flex-1 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition"
                  >
                    Mark as read
                  </button>
                )}
                <button
                  onClick={handleClearAll}
                  className="flex-1 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  Clear all
                </button>
              </div>
            </>
          ) : (
            <div className="p-8 text-center">
              <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600 font-medium">All caught up!</p>
              <p className="text-gray-500 text-sm mt-1">
                No notifications at the moment
              </p>
            </div>
          )}
        </div>
      )}

      {/* Overlay to close notification center */}
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
}
