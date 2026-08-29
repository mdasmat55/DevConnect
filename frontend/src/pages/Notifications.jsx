import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { Bell, Check, MessageCircle, ThumbsUp, UserPlus } from 'lucide-react';
import { Button, Card, EmptyState, PageHeader } from '../components/ui';
import { formatRelativeDate } from '../utils/date';

const notificationMeta = {
  connection_request: { icon: UserPlus, label: 'Connection request' },
  connection_accepted: { icon: UserPlus, label: 'Connection accepted' },
  post_like: { icon: ThumbsUp, label: 'Post like' },
  post_comment: { icon: MessageCircle, label: 'Post comment' },
};

const getNotificationAge = (date) => {
  const age = formatRelativeDate(date);
  return age === 'now' ? age : `${age} ago`;
};

export const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [markingId, setMarkingId] = useState('');

  const fetchNotifications = useCallback(async () => {
    try {
      const response = await api.get('/notifications');
      setNotifications(response.data.notifications.filter((notification) => !notification.isRead));
    } catch (error) {
      console.log(error.response?.data);
    }
  }, []);

  const handleMarkAsRead = async (notificationId) => {
    if (markingId) {
      return;
    }

    setMarkingId(notificationId);

    try {
      await api.put(`/notifications/${notificationId}/read`, {});
      setNotifications((currentNotifications) =>
        currentNotifications.filter((notification) => notification._id !== notificationId)
      );
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || 'Could not mark notification as read');
    } finally {
      setMarkingId('');
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <div>
      <PageHeader
        eyebrow="Activity"
        title="Notifications"
        description="Unread reactions, comments, and connection activity from your network."
      />

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No unread notifications"
          description="You are all caught up."
        />
      ) : (
        <div className="grid gap-4">
          {notifications.map((notification) => {
            const meta = notificationMeta[notification.type] || notificationMeta.post_comment;
            const Icon = meta.icon;

            return (
              <Card
                key={notification._id}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4 max-sm:grid-cols-[auto_minmax(0,1fr)] p-5"
              >
                <div className="inline-flex h-10.5 w-10.5 items-center justify-center rounded-full bg-[#e8f3ff] text-[#0a66c2]">
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#0a66c2]/16 bg-[#e8f3ff] px-2.5 py-1 text-xs font-bold text-[#0a66c2]">
                      {meta.label}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {getNotificationAge(notification.createdAt)}
                    </span>
                  </div>

                  <h3>{notification.message}</h3>
                  <p>From {notification.sender?.username || 'DevConnect'}</p>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleMarkAsRead(notification._id)}
                  disabled={markingId === notification._id}
                >
                  <Check size={16} />
                  {markingId === notification._id ? 'Marking...' : 'Read'}
                </Button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
