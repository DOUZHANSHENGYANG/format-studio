import { useEffect } from 'react';
import './Toast.css';

export interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  useEffect(() => {
    if (visible) {
      // Accessibility: announce toast to screen readers
      const announcer = document.getElementById('toast-announcer');
      if (announcer) {
        announcer.textContent = message;
        setTimeout(() => {
          announcer.textContent = '';
        }, 1000);
      }
    }
  }, [message, visible]);

  return (
    <div
      className={`toast${visible ? ' is-visible' : ''}`}
      aria-live="assertive"
      aria-atomic="true"
    >
      {message}
    </div>
  );
}
