'use client';

import { useMemo, useState } from 'react';
import { Search, Filter, Download, RefreshCw, Database, ChevronDown } from 'lucide-react';

type Row = Record<string, any>;

export default function FrontendTestDataBrowser() {
  const tables = useMemo(() => ([
    { name: 'app_users', rowCount: 2, icon: '👤' },
    { name: 'posts', rowCount: 12, icon: '📝' },
    { name: 'orders', rowCount: 114, icon: '🛒' }
  ]), []);

  const mockData: Record<string, Row[]> = {
    app_users: [
      { id: 1, username: 'admin', email: 'admin@example.com', created_at: '2024-01-01', status: 'active' },
      { id: 2, username: 'demo', email: 'demo@example.com', created_at: '2024-01-10', status: 'active' }
    ],
    posts: [
      { id: 1, title: 'Getting Started with MiniBase', author_id: 1, published: true, views: 245 },
      { id: 2, title: 'Advanced Database Queries', author_id: 1, published: true, views: 189 }
    ],
    orders: [
      { id: 101, amount: 19.99, status: 'paid', customer: 'John Doe', date: '2024-01-15' },
      { id: 102, amount: 5.0, status: 'pending', customer: 'Jane Smith', date: '2024-01-16' }
    ]
  };

  const [selectedTable, setSelectedTable] = useState<string>(tables[0].name);
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const data = mockData[selectedTable] || [];
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800 border-green-200',
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      paid: 'bg-blue-100 text-blue-800 border-blue-200',
      published: 'bg-purple-100 text-purple-800 border-purple-200'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Data Browser</h1>
              <p className="text-gray-600">Explore and manage your database records</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>

          {/* Table Selector and Search */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <select
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[200px]"
              >
                {tables.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.icon} {t.name} ({t.rowCount} records)
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button className="flex items-center px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Database className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">{selectedTable}</h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  {data.length} records
                </span>
              </div>
            </div>
          </div>

          {data.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {columns.map((column) => (
                      <th key={column} className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {data.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      {columns.map((column) => (
                        <td key={column} className="px-6 py-4 whitespace-nowrap">
                          {column === 'status' || column === 'published' ? (
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadge(String(row[column]))}`}>
                              {String(row[column])}
                            </span>
                          ) : column === 'amount' ? (
                            <span className="text-sm font-medium text-gray-900">
                              ${Number(row[column]).toFixed(2)}
                            </span>
                          ) : column === 'views' ? (
                            <span className="text-sm text-gray-600">
                              {Number(row[column]).toLocaleString()} views
                            </span>
                          ) : (
                            <span className="text-sm text-gray-900">{String(row[column])}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <Database className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Records Found</h3>
              <p className="text-gray-500">This table doesn't contain any data yet.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {data.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing <span className="font-medium">1</span> to <span className="font-medium">{data.length}</span> of{' '}
                <span className="font-medium">{data.length}</span> results
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
                  1
                </button>
                <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}