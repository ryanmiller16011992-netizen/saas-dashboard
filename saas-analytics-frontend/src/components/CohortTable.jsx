import React, { useMemo } from 'react';
import { formatISO, parseISO } from 'date-fns';

/*
  This is a simplified cohort table: groups users by signup month and shows
  avg logins in the selected period and churned counts.
*/
export default function CohortTable({ users = [], usage = [] }) {
  const cohorts = useMemo(() => {
    // group users by signup month
    const map = {};
    users.forEach((u) => {
      const month = (u?.signup_date || u?.date || '') || 'unknown';
      if (!map[month]) map[month] = { month, users: [], churned: 0 };
      map[month].users.push(u);
      if (u.churned) map[month].churned++;
    });

    // attach avg usage
    Object.values(map).forEach((c) => {
      let totalLogins = 0;
      c.users.forEach((u) => {
        const userUsage = usage.filter((x) => Number(x.user_id) === Number(u.id));
        totalLogins += userUsage.reduce((s, x) => s + Number(x.logins || 0), 0);
      });
      c.avgLogins = c.users.length ? (totalLogins / c.users.length).toFixed(1) : '0.0';
      c.size = c.users.length;
    });

    return Object.values(map).sort((a, b) => (a.month > b.month ? -1 : 1)).slice(0, 12);
  }, [users, usage]);

  if (cohorts.length === 0) return <div className="text-sm text-gray-500">No cohort data</div>;

  return (
    <div className="overflow-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left">
            <th className="py-2">Cohort (Signup Month)</th>
            <th className="py-2">Users</th>
            <th className="py-2">Churned</th>
            <th className="py-2">Avg Logins</th>
          </tr>
        </thead>
        <tbody>
          {cohorts.map((c) => (
            <tr key={c.month} className="border-t">
              <td className="py-2">{c.month}</td>
              <td className="py-2">{c.size}</td>
              <td className="py-2">{c.churned}</td>
              <td className="py-2">{c.avgLogins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
