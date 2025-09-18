'use client';

import { useMemo, useState } from 'react';

type Row = Record<string, any>;

export default function FrontendTestDataBrowser() {
  const tables = useMemo(() => ([
    { name: 'app_users', rowCount: 2 },
    { name: 'posts', rowCount: 12 },
    { name: 'orders', rowCount: 114 }
  ]), []);

  const mockData: Record<string, Row[]> = {
    app_users: [
      { id: 1, username: 'admin', email: 'admin@example.com', created_at: '2024-01-01' },
      { id: 2, username: 'demo', email: 'demo@example.com', created_at: '2024-01-10' }
    ],
    posts: [
      { id: 1, title: 'Hello', author_id: 1 },
      { id: 2, title: 'World', author_id: 1 }
    ],
    orders: [
      { id: 101, amount: 19.99, status: 'paid' },
      { id: 102, amount: 5.0, status: 'pending' }
    ]
  };

  const [selectedTable, setSelectedTable] = useState<string>(tables[0].name);
  const data = mockData[selectedTable] || [];
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Table:</label>
        <select
          value={selectedTable}
          onChange={(e) => setSelectedTable(e.target.value)}
          className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          {tables.map((t) => (
            <option key={t.name} value={t.name}>{t.name} ({t.rowCount} records)</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Table: {selectedTable}</h3>
        </div>
        {data.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  {columns.map((c) => (
                    <th key={c} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    {columns.map((c) => (
                      <td key={c} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{String(row[c])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="text-4xl mb-4 block">📋</span>
            <p className="text-gray-500">No Records Found</p>
          </div>
        )}
      </div>
    </div>
  );
}


