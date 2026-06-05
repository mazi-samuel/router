import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { uiActions } from '../../store';

export default function Notification() {
  const dispatch = useDispatch();
  const { notification } = useSelector(state => state.ui);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        dispatch(uiActions.clearNotification());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, dispatch]);

  if (!notification) return null;

  const { type = 'info', message, title } = notification;

  const bgColor = {
    success: 'bg-green-50',
    error: 'bg-error-container',
    warning: 'bg-orange-50',
    info: 'bg-tertiary-fixed',
  }[type];

  const borderColor = {
    success: 'border-green-200',
    error: 'border-error-container',
    warning: 'border-orange-200',
    info: 'border-tertiary-fixed-dim',
  }[type];

  const IconComponent = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertCircle,
    info: Info,
  }[type];

  const textColor = {
    success: 'text-green-800',
    error: 'text-error',
    warning: 'text-orange-800',
    info: 'text-on-tertiary-fixed',
  }[type];

  return (
    <div className={`fixed top-20 right-4 max-w-sm z-50 ${bgColor} border ${borderColor} rounded-lg shadow-lg p-4 animate-in slide-in-from-top`}>
      <div className="flex items-start gap-3">
        <IconComponent size={24} className={textColor} />
        <div className="flex-grow">
          {title && <h3 className={`font-medium ${textColor}`}>{title}</h3>}
          <p className={`text-sm ${textColor}`}>{message}</p>
        </div>
        <button
          onClick={() => dispatch(uiActions.clearNotification())}
          className={`${textColor} hover:opacity-70 transition`}
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
