import { useEffect } from 'react';
import './Notification.css';

export interface NotificationData {
  id: string;
  type: 'success' | 'error';
  message: string;
  duration?: number;
}

interface NotificationProps {
  notification: NotificationData;
  onClose: (id: string) => void;
}

const Notification = ({ notification, onClose }: NotificationProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(notification.id);
    }, notification.duration || 4000);

    return () => clearTimeout(timer);
  }, [notification.id, notification.duration, onClose]);

  return (
    <div 
      className={`notification notification-${notification.type}`}
      onClick={() => onClose(notification.id)}
    >
      <div className="notification-icon">
        {notification.type === 'success' ? '✅' : '⚠️'}
      </div>
      <div className="notification-content">
        <div className="notification-message">{notification.message}</div>
      </div>
      <button className="notification-close" onClick={(e) => {
        e.stopPropagation();
        onClose(notification.id);
      }}>
        ×
      </button>
    </div>
  );
};

export default Notification;
