'use client';

export default function FrontendTestDashboard() {
  const stats = {
    totalTables: 3,
    totalRows: 128,
    tables: [
      { name: 'app_users', rowCount: 2 },
      { name: 'posts', rowCount: 12 },
      { name: 'orders', rowCount: 114 }
    ]
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to MiniBase (Mock)</h1>
        <p className="text-gray-600">Frontend-only dashboard preview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm font-medium text-gray-500">Total Tables</p>
          <p className="text-2xl font-semibold text-gray-900">{stats.totalTables}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm font-medium text-gray-500">Total Records</p>
          <p className="text-2xl font-semibold text-gray-900">{stats.totalRows}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <p className="text-sm font-medium text-gray-500">API Endpoints</p>
          <p className="text-2xl font-semibold text-gray-900">{stats.totalTables * 4}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Tables Overview</h3>
        </div>
        <div className="p-6 space-y-3">
          {stats.tables.map((table, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div className="flex items-center">
                <span className="text-lg mr-3">🗂️</span>
                <span className="font-medium text-gray-900">{table.name}</span>
              </div>
              <span className="text-sm text-gray-500">{table.rowCount} records</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


