import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

/*
  This component approximates a funnel by aggregating marketing leads -> conversions
  and displays them as bars (descending) to visually suggest funnel stages.
*/
export default function FunnelChart({ data = [] }) {
  const agg = useMemo(() => {
    const grouped = {};
    data.forEach((d) => {
      const key = d.campaign || `${d.channel || 'channel'}`;
      if (!grouped[key]) grouped[key] = { campaign: key, leads: 0, conversions: 0 };
      grouped[key].leads += Number(d.leads || 0);
      grouped[key].conversions += Number(d.conversions || 0);
    });
    const arr = Object.values(grouped).sort((a, b) => b.leads - a.leads).slice(0, 8);
    return arr;
  }, [data]);

  return (
    <div style={{ height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={agg} layout="vertical" margin={{ left: 40 }}>
          <XAxis type="number" />
          <YAxis type="category" dataKey="campaign" width={150} />
          <Tooltip />
          <Legend />
          <Bar dataKey="leads" stackId="a" name="Leads" fill="#8884d8" />
          <Bar dataKey="conversions" stackId="a" name="Conversions" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
