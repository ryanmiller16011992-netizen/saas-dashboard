import React, { useEffect, useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import { fetchRevenue, fetchUsers, fetchChurn, fetchUsage, fetchMarketing } from './api';
import RevenueChart from './components/RevenueChart';
import FunnelChart from './components/FunnelChart';
import CohortTable from './components/CohortTable';
import GeoMap from './components/GeoMap';
import Heatmap from './components/Heatmap';
import Filters from './components/Filters';
import Loader from './components/Loader';
import ErrorBox from './components/ErrorBox';

export default function App() {
  const [filters, setFilters] = useState({
    from: '2024-03-01',
    to: format(new Date(), 'yyyy-MM-dd'),
    subscription: 'All'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [revenue, setRevenue] = useState([]);
  const [users, setUsers] = useState([]);
  const [churn, setChurn] = useState(null);
  const [usage, setUsage] = useState([]);
  const [marketing, setMarketing] = useState([]);

  async function loadAll() {
    setLoading(true);
    setError(null);
    try {
      const params = {
        from: filters.from,
        to: filters.to,
        subscription: filters.subscription === 'All' ? undefined : filters.subscription
      };

      const [revRes, usersRes, churnRes, usageRes, marketingRes] = await Promise.all([
        fetchRevenue(params),
        fetchUsers(params),
        fetchChurn(params),
        fetchUsage(params),
        fetchMarketing(params)
      ]);

      setRevenue(revRes.data);
      setUsers(usersRes.data);
      setChurn(churnRes.data);
      setUsage(usageRes.data);
      setMarketing(marketingRes.data);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const totals = useMemo(() => {
    const totalRevenue = revenue.reduce((s, r) => s + Number(r.total || 0), 0);
    const totalUsers = users.length;
    const churnRate = churn ? ((churn.churned / Math.max(1, churn.total)) * 100).toFixed(1) : 0;
    return { totalRevenue, totalUsers, churnRate };
  }, [revenue, users, churn]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">SaaS Analytics — Dashboard</h1>
          <div className="text-sm text-gray-600">Connected to: <span className="font-medium">Local API</span></div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <Filters filters={filters} setFilters={setFilters} />

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-medium">Revenue Trend</h2>
              <div className="text-sm text-gray-600">Total: ${totals.totalRevenue.toFixed(2)}</div>
            </div>
            {loading ? <Loader height={320} /> : error ? <ErrorBox message={error} /> : <RevenueChart data={revenue} />}
          </div>

          <div className="card">
            <h2 className="text-lg font-medium mb-2">Overview</h2>
            {loading ? (
              <Loader height={160} />
            ) : error ? (
              <ErrorBox message={error} />
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-500">Active Users</div>
                    <div className="text-xl font-semibold">{totals.totalUsers}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Churn Rate</div>
                    <div className="text-xl font-semibold">{totals.churnRate}%</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm text-gray-500 mb-1">Top Channels</h3>
                  <ul className="text-sm space-y-1">
                    {marketing.slice(0, 4).map((m, i) => (
                      <li key={i} className="flex justify-between">
                        <span>{m.campaign} ({m.channel})</span>
                        <span className="font-medium">{m.conversions}</span>
                      </li>
                    ))}
                    {marketing.length === 0 && <li className="text-gray-500">No marketing data</li>}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="card lg:col-span-2">
            <h2 className="text-lg font-medium mb-3">Acquisition Funnel</h2>
            {loading ? <Loader height={260} /> : error ? <ErrorBox message={error} /> : <FunnelChart data={marketing} />}
          </div>

          <div className="card">
            <h2 className="text-lg font-medium mb-3">Geo Distribution</h2>
            {loading ? <Loader height={260} /> : error ? <ErrorBox message={error} /> : <GeoMap users={users} />}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="card lg:col-span-2">
            <h2 className="text-lg font-medium mb-3">Cohort / Churn Table</h2>
            {loading ? <Loader height={300} /> : error ? <ErrorBox message={error} /> : <CohortTable users={users} usage={usage} />}
          </div>

          <div className="card">
            <h2 className="text-lg font-medium mb-3">Feature Usage Heatmap</h2>
            {loading ? <Loader height={300} /> : error ? <ErrorBox message={error} /> : <Heatmap usage={usage} />}
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} SaaS Analytics Demo</footer>
      </main>
    </div>
  );
}
