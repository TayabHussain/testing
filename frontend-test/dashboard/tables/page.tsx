'use client';

import { useState } from 'react';
import { Table, Plus, Search, Database, Key, Eye, Trash2, Edit, MoreVertical } from 'lucide-react';

export default function FrontendTestTables() {
  const [searchTerm, setSearchTerm] = useState('');

  const tables = [
    {
      name: 'app_users',
      rowCount: 2,
      icon: '👤',
      description: 'Application user accounts and authentication data',
      lastModified: '2024-01-20',
      size: '2.1 KB',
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
      icon: '📝',
      description: 'Blog posts and article content',
      lastModified: '2024-01-19',
      size: '15.7 KB',
      schema: {
        name: 'posts',
        columns: [
          { name: 'id', type: 'INTEGER', notnull: true, dflt_value: null, pk: true },
          { name: 'title', type: 'TEXT', notnull: true, dflt_value: null, pk: false },
          { name: 'content', type: 'TEXT', notnull: false, dflt_value: null, pk: false },
          { name: 'author_id', type: 'INTEGER', notnull: true, dflt_value: null, pk: false },
          { name: 'published', type: 'BOOLEAN', notnull: false, dflt_value: 'false', pk: false }
        ]
      }
    },
    {
      name: 'orders',
      rowCount: 114,
      icon: '🛒',
      description: 'E-commerce orders and transaction records',
      lastModified: '2024-01-18',
      size: '89.3 KB',
      schema: {
        name: 'orders',
        columns: [
          { name: 'id', type: 'INTEGER', notnull: true, dflt_value: null, pk: true },
          { name: 'customer_id', type: 'INTEGER', notnull: true, dflt_value: null, pk: false },
          { name: 'amount', type: 'DECIMAL', notnull: true, dflt_value: null, pk: false },
          { name: 'status', type: 'TEXT', notnull: true, dflt_value: 'pending', pk: false },
          { name: 'created_at', type: 'DATETIME', notnull: false, dflt_value: 'CURRENT_TIMESTAMP', pk: false }
        ]
      }
    }
  ];

  const [selectedTable, setSelectedTable] = useState(tables[0]);

  const getTypeColor = (type: string) => {
    const colors = {
      'INTEGER': 'bg-blue-100 text-blue-800 border-blue-200',
      'TEXT': 'bg-green-100 text-green-800 border-green-200',
      'DATETIME': 'bg-purple-100 text-purple-800 border-purple-200',
      'BOOLEAN': 'bg-orange-100 text-orange-800 border-orange-200',
      'DECIMAL': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Database Tables</h1>
              <p className="text-gray-600">Manage your database schema and table structures</p>
            </div>
            <button className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl opacity-60 cursor-not-allowed">
              <Plus className="w-5 h-5 mr-2" />
              Create Table
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tables..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tables List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                <h3 className="text-lg font-semibold text-gray-900">Tables ({tables.length})</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {tables.map((table) => (
                  <div
                    key={table.name}
                    onClick={() => setSelectedTable(table)}
                    className={`p-6 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                      selectedTable.name === table.name ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{table.icon}</div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{table.name}</h4>
                          <p className="text-sm text-gray-500 mt-1">{table.rowCount} records</p>
                          <p className="text-xs text-gray-400 mt-1">{table.size}</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mt-3 line-clamp-2">{table.description}</p>
                    <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                      <span>Modified {table.lastModified}</span>
                      <span>{table.schema.columns.length} columns</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Table Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{selectedTable.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{selectedTable.name}</h3>
                      <p className="text-sm text-gray-500">{selectedTable.description}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="flex items-center px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors opacity-60 cursor-not-allowed">
                      <Eye className="w-4 h-4 mr-1" />
                      View Data
                    </button>
                    <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors opacity-60 cursor-not-allowed">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </button>
                    <button className="flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-60 cursor-not-allowed">
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Table Stats */}
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{selectedTable.rowCount}</div>
                    <div className="text-sm text-gray-500">Records</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{selectedTable.schema.columns.length}</div>
                    <div className="text-sm text-gray-500">Columns</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{selectedTable.size}</div>
                    <div className="text-sm text-gray-500">Size</div>
                  </div>
                </div>
              </div>

              {/* Schema */}
              <div className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Database className="w-5 h-5 mr-2" />
                  Schema
                </h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 text-sm font-semibold text-gray-600">Column</th>
                        <th className="text-left py-3 text-sm font-semibold text-gray-600">Type</th>
                        <th className="text-left py-3 text-sm font-semibold text-gray-600">Nullable</th>
                        <th className="text-left py-3 text-sm font-semibold text-gray-600">Default</th>
                        <th className="text-left py-3 text-sm font-semibold text-gray-600">Key</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedTable.schema.columns.map((column, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                          <td className="py-3">
                            <div className="flex items-center">
                              <span className="font-medium text-gray-900">{column.name}</span>
                              {column.pk && <Key className="w-4 h-4 ml-2 text-yellow-500" />}
                            </div>
                          </td>
                          <td className="py-3">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getTypeColor(column.type)}`}>
                              {column.type}
                            </span>
                          </td>
                          <td className="py-3">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              column.notnull 
                                ? 'bg-red-100 text-red-800 border border-red-200' 
                                : 'bg-green-100 text-green-800 border border-green-200'
                            }`}>
                              {column.notnull ? 'NOT NULL' : 'NULLABLE'}
                            </span>
                          </td>
                          <td className="py-3 text-sm text-gray-600">
                            {column.dflt_value ? (
                              <code className="px-2 py-1 bg-gray-100 rounded text-xs">{column.dflt_value}</code>
                            ) : (
                              <span className="text-gray-400">—</span>
                            )}
                          </td>
                          <td className="py-3">
                            {column.pk ? (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
                                <Key className="w-3 h-3 mr-1" />
                                PRIMARY
                              </span>
                            ) : (
                              <span className="text-gray-400">—</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}