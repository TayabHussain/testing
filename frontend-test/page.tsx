'use client';

import Link from 'next/link';

export default function FrontendTestIndex() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Frontend Test Pages</h1>
          <p className="text-gray-600 mt-2">Mocked pages with no backend calls</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Pages</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/frontend-test/login" className="text-blue-600 hover:text-blue-800">
                Login (mock)
              </Link>
            </li>
            <li>
              <Link href="/frontend-test/dashboard" className="text-blue-600 hover:text-blue-800">
                Dashboard (mock)
              </Link>
            </li>
            <li className="ml-4 list-disc">
              <Link href="/frontend-test/dashboard/data" className="text-blue-600 hover:text-blue-800">
                Data Browser (mock)
              </Link>
            </li>
            <li className="ml-4 list-disc">
              <Link href="/frontend-test/dashboard/users" className="text-blue-600 hover:text-blue-800">
                Users (mock)
              </Link>
            </li>
            <li className="ml-4 list-disc">
              <Link href="/frontend-test/dashboard/tables" className="text-blue-600 hover:text-blue-800">
                Tables (mock)
              </Link>
            </li>
            <li className="ml-4 list-disc">
              <Link href="/frontend-test/dashboard/api" className="text-blue-600 hover:text-blue-800">
                API Explorer (mock)
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}


