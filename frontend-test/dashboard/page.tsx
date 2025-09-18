'use client';

import { Database, Users, FileText, TrendingUp, Activity, Clock } from 'lucide-react';

export default function FrontendTestDashboard() {
  const stats = {
    totalTables: 3,
    totalRows: 128,
    tables: [
      { name: 'app_users', rowCount: 2, icon: Users, color: 'from-blue-500 to-blue-600' },
      { name: 'posts', rowCount: 12, icon: FileText, color: 'from-green-500 to-green-600' },
      { name: 'orders', rowCount: 114, icon: TrendingUp, color: 'from-purple-500 to-purple-600' }
    ]
  };

  const metrics = [
    { label: 'Total Tables', value: stats.totalTables, icon: Database, change: '+2', changeType: 'positive' },
    { label: 'Total Records', value: stats.totalRows, icon: Activity, change: '+12', changeType: 'positive' },
    { label: 'API Endpoints', value: stats.totalTables * 4, icon: TrendingUp, change: '+8', changeType: 'positive' },
    { label: 'Active Sessions', value: 3, icon: Clock, change: '+1', changeType: 'positive' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                Dashboard Overview
              </h1>
              <p className="text-gray-600">Welcome back! Here's what's happening with your database.</p>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-full border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700">System Online</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${
                    metric.changeType === 'positive' 
                      ? 'text-green-700 bg-green-50 border border-green-200' 
                      : 'text-red-700 bg-red-50 border border-red-200'
                  }`}>
                    {metric.change}
                  </div>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">{metric.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tables Overview */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="px-8 py-6 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">Database Tables</h3>
            <p className="text-gray-600 mt-1">Overview of your database structure</p>
          </div>
          <div className="p-8">
            <div className="grid gap-4">
              {stats.tables.map((table, index) => {
                const Icon = table.icon;
                return (
                  <div
                    key={table.name}
                    className="group flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-200 hover:border-gray-200"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 bg-gradient-to-br ${table.color} rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-lg">{table.name}</h4>
                        <p className="text-gray-600">{table.rowCount} records</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Growth</div>
                        <div className="text-green-600 font-medium">+{Math.floor(Math.random() * 20)}%</div>
                      </div>
                      <div className="w-16 h-8 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'New user registered', time: '2 minutes ago', type: 'user' },
                { action: 'Database backup completed', time: '1 hour ago', type: 'system' },
                { action: 'API endpoint accessed', time: '3 hours ago', type: 'api' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'user' ? 'bg-green-500' :
                    activity.type === 'system' ? 'bg-blue-500' : 'bg-purple-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
            <div className="space-y-4">
              {[
                { metric: 'Database Performance', value: 98, color: 'green' },
                { metric: 'API Response Time', value: 85, color: 'blue' },
                { metric: 'Storage Usage', value: 45, color: 'yellow' }
              ].map((health, index) => (
                <div key={index}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-gray-700">{health.metric}</span>
                    <span className="text-gray-600">{health.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${
                        health.color === 'green' ? 'from-green-400 to-green-600' :
                        health.color === 'blue' ? 'from-blue-400 to-blue-600' :
                        'from-yellow-400 to-yellow-600'
                      }`}
                      style={{ width: `${health.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}