import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, X } from 'lucide-react';

/**
 * AlertNotification Component
 * Displays actionable, accessible feedback for CRUD operations (success, error, warning).
 */
export const AlertNotification = ({
  type = 'success', // 'success' | 'error' | 'warning'
  message = '',
  onClose,
  autoCloseDuration = 4000,
}) => {
  useEffect(() => {
    if (!message || !onClose || !autoCloseDuration) return;
    const timer = setTimeout(() => {
      onClose();
    }, autoCloseDuration);
    return () => clearTimeout(timer);
  }, [message, onClose, autoCloseDuration]);

  if (!message) return null;

  const styles = {
    success: {
      bg: 'bg-emerald-50 border-emerald-300 text-emerald-800',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />,
    },
    error: {
      bg: 'bg-red-50 border-red-300 text-red-800',
      icon: <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />,
    },
    warning: {
      bg: 'bg-amber-50 border-amber-300 text-amber-800',
      icon: <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />,
    },
  };

  const currentStyle = styles[type] || styles.success;

  return (
    <div
      role="alert"
      className={`flex items-center justify-between p-3.5 rounded-lg border text-xs sm:text-sm font-medium transition-all shadow-xs ${currentStyle.bg}`}
    >
      <div className="flex items-center gap-2.5">
        {currentStyle.icon}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="p-1 rounded hover:bg-black/5 text-current opacity-70 hover:opacity-100 transition-opacity cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default AlertNotification;
