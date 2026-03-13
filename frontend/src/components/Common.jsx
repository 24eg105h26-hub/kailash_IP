import React from 'react';

export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}

export function ErrorBoundary({ children, error, onReset }) {
  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <p className="font-bold">Something went wrong</p>
        <p>{error}</p>
        {onReset && (
          <button
            onClick={onReset}
            className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Try Again
          </button>
        )}
      </div>
    );
  }
  return children;
}

export function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      {title && <h2 className="text-2xl font-bold mb-4 text-gray-800">{title}</h2>}
      {children}
    </div>
  );
}

export function Alert({ type = 'info', title, message }) {
  const bgColor = {
    info: 'bg-blue-100 border-blue-400 text-blue-700',
    success: 'bg-green-100 border-green-400 text-green-700',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
    error: 'bg-red-100 border-red-400 text-red-700',
  }[type];

  return (
    <div className={`border px-4 py-3 rounded mb-4 ${bgColor}`}>
      {title && <p className="font-bold">{title}</p>}
      <p>{message}</p>
    </div>
  );
}

export function Badge({ text, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
    purple: 'bg-purple-100 text-purple-800',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-bold ${colors[color]}`}>
      {text}
    </span>
  );
}
