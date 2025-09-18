'use client';

export default function FrontendTestTables() {
  const tables = [
    {
      name: 'app_users',
      rowCount: 2,
      schema: {
        name: 'app_users',
        columns: [
          { name: 'id', type: 'INTEGER', notnull: true, dflt_value: null, pk: true },
          { name: 'username', type: 'TEXT', notnull: true, dflt_value: null, pk: false },
          { name: 'email', type: 'TEXT', notnull: true, dflt_value: null, pk: false },
          { name: 'created_at', type: 'DATETIME', notnull: false, dflt_value: 'CURRENT_TIMESTAMP', pk: false }
        ]
      }
    },
    {
      name: 'posts',
      rowCount: 12,
      schema: {
        name: 'posts',
        columns: [
          { name: 'id', type: 'INTEGER', notnull: true, dflt_value: null, pk: true },
          { name: 'title', type: 'TEXT', notnull: true, dflt_value: null, pk: false },
          { name: 'author_id', type: 'INTEGER', notnull: true, dflt_value: null, pk: false }
        ]
      }
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tables (Mock)</h1>
          <p className="text-gray-600">Frontend-only schema preview</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md opacity-60 cursor-not-allowed">Create Table</button>
      </div>

      <div className="grid gap-6">
        {tables.map((table) => (
          <div key={table.name} className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{table.name}</h3>
                  <p className="text-sm text-gray-500">{table.rowCount} records</p>
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-300 cursor-not-allowed text-sm" title="Disabled in mock">
                    View Data
                  </button>
                  <button className="text-red-300 cursor-not-allowed text-sm" title="Disabled in mock">
                    Delete
                  </button>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 text-sm font-medium text-gray-500">Column</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-500">Type</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-500">Nullable</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-500">Default</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-500">Primary Key</th>
                  </tr>
                </thead>
                <tbody>
                  {table.schema.columns.map((c, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="py-2 text-sm font-medium text-gray-900">{c.name}</td>
                      <td className="py-2 text-sm text-gray-600">{c.type}</td>
                      <td className="py-2 text-sm text-gray-600">{c.notnull ? '❌' : '✅'}</td>
                      <td className="py-2 text-sm text-gray-600">{c.dflt_value || '-'}</td>
                      <td className="py-2 text-sm text-gray-600">{c.pk ? '🔑' : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


