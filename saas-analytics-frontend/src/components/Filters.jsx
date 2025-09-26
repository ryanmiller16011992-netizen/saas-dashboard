import React from 'react';

export default function Filters({ filters, setFilters }) {
  const onChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="card flex flex-col lg:flex-row gap-4 items-center">
      <div className="flex-1">
        <label className="text-sm text-gray-600">Date from</label>
        <input name="from" value={filters.from} onChange={onChange} type="date" className="w-full mt-1 p-2 border rounded" />
      </div>

      <div className="flex-1">
        <label className="text-sm text-gray-600">Date to</label>
        <input name="to" value={filters.to} onChange={onChange} type="date" className="w-full mt-1 p-2 border rounded" />
      </div>

      <div className="flex-1">
        <label className="text-sm text-gray-600">Subscription Tier</label>
        <select name="subscription" value={filters.subscription} onChange={onChange} className="w-full mt-1 p-2 border rounded">
          <option>All</option>
          <option>Free</option>
          <option>Pro</option>
          <option>Enterprise</option>
        </select>
      </div>

      <div className="w-full lg:w-auto">
        <button
          onClick={() => setFilters({ ...filters })}
          className="mt-4 lg:mt-6 px-4 py-2 bg-brand-500 text-white rounded"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
