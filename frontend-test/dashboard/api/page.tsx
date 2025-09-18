'use client';

import { useEffect, useMemo, useState } from 'react';
import { Play, Copy, Download, Code, Database, Zap, CheckCircle, AlertCircle } from 'lucide-react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export default function FrontendTestApiExplorer() {
  const tables = useMemo(() => ([
    { name: 'app_users', rowCount: 2, icon: '👤' },
    { name: 'posts', rowCount: 12, icon: '📝' },
    { name: 'orders', rowCount: 114, icon: '🛒' }
  ]), []);

  const [selectedTable, setSelectedTable] = useState<string>('app_users');
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [recordId, setRecordId] = useState('');
  const [endpoint, setEndpoint] = useState('');
  const [requestBody, setRequestBody] = useState('');
  const [response, setResponse] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let e = `/api/rest/${selectedTable}`;
    if ((method === 'GET' || method === 'PUT' || method === 'DELETE') && recordId) {
      e += `/${recordId}`;
    }
    setEndpoint(e);
  }, [selectedTable, method, recordId]);

  const executeRequest = () => {
    setIsLoading(true);
    setTimeout(() => {
      const mock = {
        status: method === 'DELETE' ? 204 : 200,
        statusText: method === 'DELETE' ? 'No Content' : 'OK',
        headers: {
          'Content-Type': 'application/json',
          'X-Response-Time': '45ms'
        },
        data: method === 'GET'
          ? recordId 
            ? { id: parseInt(recordId), username: 'admin', email: 'admin@example.com' }
            : [
                { id: 1, username: 'admin', email: 'admin@example.com' },
                { id: 2, username: 'demo', email: 'demo@example.com' }
              ]
          : method === 'DELETE'
            ? null
            : { id: recordId ? parseInt(recordId) : 3, success: true, message: 'Operation completed successfully' }
      };
      setResponse(mock);
      setIsLoading(false);
    }, 800);
  };

  const getExample = () => {
    const examples: Record<string, any> = {
      app_users: { 
        username: 'newuser', 
        email: 'user@example.com', 
        password: 'securepassword123',
        role: 'user'
      },
      posts: { 
        title: 'My New Blog Post', 
        content: 'This is the content of my blog post...', 
        author_id: 1,
        published: true
      },
      orders: {
        customer_id: 1,
        amount: 29.99,
        status: 'pending',
        items: [
          { product_id: 1, quantity: 2, price: 14.99 }
        ]
      }
    };
    return JSON.stringify(examples[selectedTable] || examples.app_users, null, 2);
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return 'text-green-600 bg-green-50 border-green-200';
    if (status >= 400 && status < 500) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getMethodColor = (m: HttpMethod) => {
    const colors = {
      GET: 'bg-blue-600 hover:bg-blue-700',
      POST: 'bg-green-600 hover:bg-green-700',
      PUT: 'bg-yellow-600 hover:bg-yellow-700',
      DELETE: 'bg-red-600 hover:bg-red-700'
    };
    return colors[m];
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">API Explorer</h1>
              <p className="text-gray-600">Test and explore your REST API endpoints with live examples</p>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-200">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">Mock API</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Request Panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center mb-6">
                <Code className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Request Configuration</h3>
              </div>

              {/* Table Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Select Table:</label>
                <div className="grid grid-cols-1 gap-2">
                  {tables.map((table) => (
                    <button
                      key={table.name}
                      onClick={() => setSelectedTable(table.name)}
                      className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                        selectedTable === table.name
                          ? 'bg-blue-50 border-blue-200 text-blue-900'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{table.icon}</span>
                        <span className="font-medium">{table.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{table.rowCount} records</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* HTTP Method */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">HTTP Method:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['GET','POST','PUT','DELETE'] as const).map((m) => (
                    <button 
                      key={m} 
                      onClick={() => setMethod(m)} 
                      className={`px-4 py-3 rounded-lg text-sm font-semibold border transition-all duration-200 ${
                        method === m
                          ? `text-white ${getMethodColor(m)}`
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Record ID */}
              {(method==='GET'||method==='PUT'||method==='DELETE') && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Record ID {method==='GET'?'(optional)':'(required)'}:
                  </label>
                  <input 
                    value={recordId} 
                    onChange={(e)=>setRecordId(e.target.value)} 
                    placeholder="Enter record ID..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" 
                  />
                </div>
              )}

              {/* Endpoint */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Endpoint:</label>
                <div className="flex">
                  <span className={`px-4 py-3 text-white text-sm font-semibold rounded-l-lg ${getMethodColor(method)}`}>
                    {method}
                  </span>
                  <input 
                    value={endpoint} 
                    onChange={(e)=>setEndpoint(e.target.value)} 
                    className="flex-1 px-4 py-3 border border-l-0 border-gray-200 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  />
                  <button
                    onClick={() => copyToClipboard(endpoint)}
                    className="ml-2 px-3 py-3 text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Request Body */}
              {(method==='POST'||method==='PUT') && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold text-gray-700">Request Body (JSON):</label>
                    <button 
                      onClick={()=>setRequestBody(getExample())} 
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                    >
                      Load Example
                    </button>
                  </div>
                  <textarea 
                    value={requestBody} 
                    onChange={(e)=>setRequestBody(e.target.value)} 
                    className="w-full h-40 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm resize-none" 
                    placeholder='{"key":"value"}'
                  />
                </div>
              )}

              {/* Execute Button */}
              <button 
                onClick={executeRequest}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Executing...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Execute Request
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Response Panel */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Database className="w-5 h-5 text-gray-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Response</h3>
              </div>
              {response && (
                <div className="flex space-x-2">
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(response, null, 2))}
                    className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </button>
                  <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Download className="w-4 h-4 mr-1" />
                    Export
                  </button>
                </div>
              )}
            </div>

            {response ? (
              <div className="space-y-6">
                {/* Status */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {response.status >= 200 && response.status < 300 ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    )}
                    <span className="text-sm font-semibold text-gray-700">Status:</span>
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full border ${getStatusColor(response.status)}`}>
                      {response.status} {response.statusText}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {response.headers?.['X-Response-Time'] || '45ms'}
                  </div>
                </div>

                {/* Headers */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Response Headers:</h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    {Object.entries(response.headers || {}).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between text-sm">
                        <span className="font-medium text-gray-600">{key}:</span>
                        <span className="text-gray-800 font-mono">{value as string}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Response Body */}
                {response.data && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Response Body:</h4>
                    <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto border border-gray-200 font-mono leading-relaxed">
{JSON.stringify(response.data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Execute</h3>
                <p className="text-gray-500">Configure your request and click execute to see the response</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}