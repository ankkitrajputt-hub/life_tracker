import React, { useState, useEffect } from 'react';
import { Bell, BellOff } from 'lucide-react';

export const Settings: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      const isEnabled = localStorage.getItem('life-tracker-notifications') === 'true';
      setNotificationsEnabled(isEnabled && Notification.permission === 'granted');
    }
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (notificationsEnabled) {
      // Save state
      localStorage.setItem('life-tracker-notifications', 'true');

      // Set up hourly interval
      interval = setInterval(() => {
        if (Notification.permission === 'granted') {
          const notification = new Notification('Time to check in!', {
            body: 'How is your day going? Rate your last hour.',
            icon: '/favicon.ico', // Fallback
          });
          notification.onclick = () => {
            window.focus();
          };
        }
      }, 60 * 60 * 1000); // 1 hour
    } else {
      localStorage.setItem('life-tracker-notifications', 'false');
    }

    return () => clearInterval(interval);
  }, [notificationsEnabled]);

  const toggleNotifications = async () => {
    if (!('Notification' in window)) {
      alert("This browser does not support desktop notifications");
      return;
    }

    if (!notificationsEnabled) {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === 'granted') {
        setNotificationsEnabled(true);
        // Test notification
        new Notification("Notifications Enabled!", { body: "We'll check in with you every hour." });
      }
    } else {
      setNotificationsEnabled(false);
    }
  };

  return (
    <div className="flex items-center justify-between bg-cream p-4 rounded-xl border-2 border-dashed border-gray-200">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${notificationsEnabled ? 'bg-joy text-text' : 'bg-gray-200 text-gray-400'}`}>
          {notificationsEnabled ? <Bell size={20} /> : <BellOff size={20} />}
        </div>
        <div>
          <h4 className="font-bold text-gray-700">Hourly Check-ins</h4>
          <p className="text-xs font-semibold text-gray-400">Get a reminder to log your mood.</p>
        </div>
      </div>
      
      <button 
        onClick={toggleNotifications}
        className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${notificationsEnabled ? 'bg-neutral' : 'bg-gray-300'}`}
      >
        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${notificationsEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
      </button>
    </div>
  );
};