'use client';

import { useMemo } from 'react';

export default function FrontendTestUsers() {
  const users = useMemo(() => ([
    { id: 1, username: 'admin', email: 'admin@example.com', created_at: '2024-01-01' },
    { id: 2, username: 'demo', email: 'demo@example.com', created_at: '2024-01-10' }
  ]), []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users (Mock)</h1>
          <p className="text-gray-600">Static preview without backend</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md opacity-60 cursor-not-allowed">Add User</button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Application Users</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.username}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-gray-400 cursor-not-allowed" title="Disabled in mock">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-semibold text-blue-600">{users.length}</p>
            <p className="text-sm text-gray-500">Total Users</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-green-600">1</p>
            <p className="text-sm text-gray-500">New This Week</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-purple-600">0</p>
            <p className="text-sm text-gray-500">New Today</p>
          </div>
        </div>
      </div>
    </div>
  );
}


