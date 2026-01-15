import { useNotificationStore } from '@/store/notificationStore';

export const showNotification = (type: 'success' | 'error', message: string, duration = 5000) => {
  useNotificationStore.getState().addNotification({
    type,
    message,
    duration,
  });
};
