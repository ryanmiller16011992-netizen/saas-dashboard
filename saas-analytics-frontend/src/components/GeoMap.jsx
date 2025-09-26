import React, { useMemo } from 'react';

/*
  Simple geographic distribution: counts users by country and renders a list
  plus a tiny SVG globe placeholder colored by intensity. This avoids heavy deps.
*/
export default function GeoMap({ users = [] }) {
  const byCountry = useMemo(() => {
    const map = {};
    users.forEach((u) => {
      const c = (u.country || 'Unknown').toUpperCase();
      map[c] = (map[c] || 0) + 1;
    });
    return Object.entries(map)
      .map(([country, count]) => ({ country, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [users]);

  const max = byCountry[0] ? byCountry[0].count : 1;

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        <svg viewBox="0 0 200 120" className="w-full h-40">
          <rect width="200" height="120" rx="8" fill="#f3f4f6" />
          {/* Decorative simple circles representing intensity */}
          {byCountry.map((c, i) => {
            const size = 8 + (c.count / max) * 24;
            return <circle key={c.country} cx={30 + i * 20} cy={60} r={size} fill="#4f46e5" opacity={0.7} />;
          })}
        </svg>
      </div>

      <div className="w-48">
        <ul className="text-sm space-y-2">
          {byCountry.map((c) => (
            <li key={c.country} className="flex justify-between">
              <span>{c.country}</span>
              <span className="font-medium">{c.count}</span>
            </li>
          ))}
          {byCountry.length === 0 && <li className="text-gray-500">No users</li>}
        </ul>
      </div>
    </div>
  );
}
