'use client';

import { useEffect, useMemo, useState } from 'react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export default function FrontendTestApiExplorer() {
  const tables = useMemo(() => ([
    { name: 'app_users', rowCount: 2 },
    { name: 'posts', rowCount: 12 },
    { name: 'orders', rowCount: 114 }
  ]), []);

  const [selectedTable, setSelectedTable] = useState<string>('app_users');
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [recordId, setRecordId] = useState('');
  const [endpoint, setEndpoint] = useState('');
  const [requestBody, setRequestBody] = useState('');
  const [response, setResponse] = useState<any | null>(null);

  useEffect(() => {
    let e = `/api/rest/${selectedTable}`;
    if ((method === 'GET' || method === 'PUT' || method === 'DELETE') && recordId) {
      e += `/${recordId}`;
    }
    setEndpoint(e);
  }, [selectedTable, method, recordId]);

  const executeRequest = () => {
    const mock = {
      status: 200,
      data: method === 'GET'
        ? [{ id: 1, username: 'admin' }]
        : { ok: true }
    };
    setResponse(mock);
  };

  const getExample = () => {
    const examples: Record<string, any> = {
      app_users: { email: 'user@example.com', username: 'newuser', password_hash: '...' },
      posts: { title: 'Hello', content: 'World', author_id: 1 },
      default: { name: 'Example', active: true }
    };
    return JSON.stringify(examples[selectedTable] || examples.default, null, 2);
  };

  const getStatusColor = (s: number) => s >= 200 && s < 300 ? 'text-green-600' : s >= 400 && s < 500 ? 'text-yellow-600' : 'text-red-600';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">API Explorer (Mock)</h1>
        <p className="text-gray-600">No real requests performed</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Request</h3>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Table:</label>
              <select
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                {tables.map((t) => (
                  <option key={t.name} value={t.name}>{t.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">HTTP Method:</label>
              <div className="grid grid-cols-4 gap-2">
                {(['GET','POST','PUT','DELETE'] as const).map((m) => (
                  <button key={m} onClick={() => setMethod(m)} className={`px-3 py-2 rounded-md text-sm font-medium border ${method===m?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>{m}</button>
                ))}
              </div>
            </div>

            {(method==='GET'||method==='PUT'||method==='DELETE') && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Record ID {method==='GET'?'(optional)':'(required)'}:</label>
                <input value={recordId} onChange={(e)=>setRecordId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Endpoint:</label>
              <div className="flex">
                <span className={`px-3 py-2 bg-gray-100 border border-r-0 border-gray-300 rounded-l-md text-sm font-medium ${method==='GET'?'text-blue-600':method==='POST'?'text-green-600':method==='PUT'?'text-yellow-600':'text-red-600'}`}>{method}</span>
                <input value={endpoint} onChange={(e)=>setEndpoint(e.target.value)} className="flex-1 px-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>

            {(method==='POST'||method==='PUT') && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Request Body (JSON):</label>
                  <button onClick={()=>setRequestBody(getExample())} className="text-xs text-blue-600 hover:text-blue-800">Load Example</button>
                </div>
                <textarea value={requestBody} onChange={(e)=>setRequestBody(e.target.value)} className="w-full h-32 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 font-mono text-sm" placeholder='{"key":"value"}' />
              </div>
            )}

            <button onClick={executeRequest} className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">Execute Request</button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Response</h3>
          {response ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700">Status:</span>
                <span className={`text-sm font-medium ${getStatusColor(response.status)}`}>{response.status}</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Response Body:</label>
                <pre className="bg-gray-50 p-4 rounded-md text-sm overflow-x-auto border border-gray-200">{JSON.stringify(response.data, null, 2)}</pre>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <span className="text-4xl mb-4 block">🔌</span>
              <p>Execute a request to see the response</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


