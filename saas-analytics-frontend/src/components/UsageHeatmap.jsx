import { useEffect, useState } from 'react';
import { getUsage } from '../api';

export default function UsageHeatmap() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getUsage().then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h3>Feature Usage Heatmap</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Date</th>
            <th>Logins</th>
            <th>Feature A</th>
            <th>Feature B</th>
          </tr>
        </thead>
        <tbody>
          {data.slice(-10).map((row, i) => (
            <tr key={i}>
              <td>{row.date}</td>
              <td>{row.logins}</td>
              <td>{row.feature_a}</td>
              <td>{row.feature_b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
