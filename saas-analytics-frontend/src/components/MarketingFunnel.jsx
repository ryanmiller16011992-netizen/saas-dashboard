import { useEffect, useState } from 'react';
import { getMarketing } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function MarketingFunnel() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getMarketing().then(res => setData(res.data));
  }, []);

  return (
    <div style={{ width: '100%', height: 300 }}>
      <h3>Marketing Funnel</h3>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="campaign" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="leads" fill="#8884d8" />
          <Bar dataKey="conversions" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
