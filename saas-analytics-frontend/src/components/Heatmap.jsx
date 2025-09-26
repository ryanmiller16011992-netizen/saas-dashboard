import React, { useMemo } from 'react';

/*
  Heatmap: create a small grid of date buckets vs features and color intensity by usage counts.
  We'll aggregate by date-day (string) for simplicity and show last N days.
*/
export default function Heatmap({ usage = [] }) {
  const grid = useMemo(() => {
    // aggregate total feature hits per day
    const map = {};
    usage.forEach((r) => {
      const d = (r.date || r.day || new Date().toISOString());
      if (!map[d]) map[d] = { date: d, value: 0 };
      map[d].value += (Number(r.feature_a || 0) + Number(r.feature_b || 0) + Number(r.logins || 0));
    });
    const arr = Object.values(map).sort((a, b) => (a.date > b.date ? 1 : -1));
    return arr.slice(-21); // last 21 days
  }, [usage]);

  const max = Math.max(1, ...(grid.map((g) => g.value)));

  return (
    <div>
      <div className="grid grid-cols-3 gap-1">
        {grid.map((g) => {
          const intensity = Math.round((g.value / max) * 100);
          const bg = intensity > 66 ? 'bg-brand-500' : intensity > 33 ? 'bg-indigo-300' : 'bg-gray-200';
          return (
            <div key={g.date} className={`p-2 rounded text-xs text-center ${bg}`} style={{width: '100px', margin: '5px'}}>
              <div className="font-semibold" >{g.value}</div>
              <div className="text-gray-600" style={{width: '60px'}}>{g.date}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
