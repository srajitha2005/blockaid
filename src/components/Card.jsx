import React from 'react';

const Card = ({ children, className = '', hover = true, padding = 'p-6' }) => {
  return (
    <div
      className={`
        bg-slate-800 rounded-xl border border-slate-700 shadow-lg
        ${hover ? 'hover:shadow-xl hover:border-slate-600 transition-all duration-300' : ''}
        ${padding}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;