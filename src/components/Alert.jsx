import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

const Alert = ({ message, type = 'success', onClose }) => {
  const alertStyles = {
    success: {
      bg: 'bg-green-500/10 border-green-500/20',
      text: 'text-green-400',
      icon: CheckCircle,
    },
    error: {
      bg: 'bg-red-500/10 border-red-500/20',
      text: 'text-red-400',
      icon: XCircle,
    },
    warning: {
      bg: 'bg-yellow-500/10 border-yellow-500/20',
      text: 'text-yellow-400',
      icon: AlertCircle,
    },
    info: {
      bg: 'bg-blue-500/10 border-blue-500/20',
      text: 'text-blue-400',
      icon: Info,
    },
  };

  const { bg, text, icon: Icon } = alertStyles[type];

  return (
    <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-right-full duration-300">
      <div className={`${bg} border rounded-lg p-4 min-w-80 max-w-sm`}>
        <div className="flex items-start">
          <Icon className={`h-5 w-5 ${text} mt-0.5 mr-3`} />
          <div className="flex-1">
            <p className={`text-sm ${text}`}>{message}</p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className={`${text} hover:opacity-75 transition-opacity ml-2`}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Alert;