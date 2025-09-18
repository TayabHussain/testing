'use client';

import Link from 'next/link';
import { Database, Users, Table, Code, BarChart3, LogIn } from 'lucide-react';

export default function FrontendTestIndex() {
  const pages = [
    {
      title: 'Login',
      description: 'Authentication interface with modern form design',
      href: '/frontend-test/login',
      icon: LogIn,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Dashboard',
      description: 'Overview with statistics and key metrics',
      href: '/frontend-test/dashboard',
      icon: BarChart3,
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Data Browser',
      description: 'Browse and explore database records',
      href: '/frontend-test/dashboard/data',
      icon: Database,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Users',
      description: 'User management and statistics',
      href: '/frontend-test/dashboard/users',
      icon: Users,
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Tables',
      description: 'Database schema and table structure',
      href: '/frontend-test/dashboard/tables',
      icon: Table,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'API Explorer',
      description: 'Test and explore API endpoints',
      href: '/frontend-test/dashboard/api',
      icon: Code,
      color: 'from-violet-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23f1f5f9" fill-opacity="0.4"%3E%3Ccircle cx="7" cy="7" r="1"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      
      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <Database className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-4">
            MiniBase Frontend
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Explore our beautifully designed interface components with mock data and interactive elements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pages.map((page, index) => {
            const Icon = page.icon;
            return (
              <Link
                key={page.href}
                href={page.href}
                className="group relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${page.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                    {page.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {page.description}
                  </p>
                  
                  <div className="flex items-center text-sm font-medium text-gray-400 group-hover:text-gray-600 transition-colors">
                    <span>Explore</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-sm border border-gray-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
            <span className="text-sm font-medium text-gray-700">Frontend-only • No backend required</span>
          </div>
        </div>
      </div>
    </div>
  );
}