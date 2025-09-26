import React from 'react';

export default function ErrorBox({ message }) {
  return (
    <div className="p-4 border border-red-200 bg-red-50 text-red-700 rounded">
      <strong>Error:</strong> {message}
    </div>
  );
}
