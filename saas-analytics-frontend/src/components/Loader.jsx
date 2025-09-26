import React from 'react';

export default function Loader({ height = 200 }) {
  return (
    <div style={{ height }} className="w-full flex items-center justify-center">
      <div className="skeleton w-3/4 h-16" />
    </div>
  );
}
