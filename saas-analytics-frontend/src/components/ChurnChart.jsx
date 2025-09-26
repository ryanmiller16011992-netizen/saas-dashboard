import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getChurn } from '../api';

const COLORS = ['#0088FE', '#FF8042'];

export default function ChurnChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getChurn().then(res => {
      const { churned, total } = res.data;
      setData([
        { name: 'Active', value: total - churned },
        { name: 'Churned', value: churned }
      ]);
    });
  }, []);

  return (
    <div style={{ width: '100%', height: 300 }}>
      <h3>Churn Analysis</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8" label>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
