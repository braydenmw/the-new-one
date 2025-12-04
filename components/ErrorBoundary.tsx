import React, { useState, useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-red-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <h1 className="text-2xl font-bold text-red-900">Application Error</h1>
            </div>
            <p className="text-red-700 mb-4 text-sm">
              Something went wrong loading the application. This is likely a configuration issue.
            </p>
            <pre className="bg-red-50 p-3 rounded text-xs text-red-800 overflow-auto mb-4 max-h-32 border border-red-100">
              {this.state.error?.message}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2 font-bold"
            >
              <RefreshCw size={16} /> Reload Page
            </button>
            <p className="text-xs text-gray-500 mt-4 text-center">
              Check browser console (F12) for more details
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * APP LOADING COMPONENT
 * Shows when app is initializing
 */
export const AppLoading = () => (
  <div className="min-h-screen bg-gradient-to-br from-stone-900 via-blue-900 to-stone-900 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-stone-700 border-t-blue-400 rounded-full animate-spin mx-auto mb-4"></div>
      <h2 className="text-2xl font-bold text-white mb-2">Initializing Nexus AI</h2>
      <p className="text-stone-400 text-sm">Loading historical data and AI engines...</p>
    </div>
  </div>
);

/**
 * INITIALIZATION STATUS
 * Shows what components are loading
 */
export const InitializationStatus = ({ statuses }: { statuses: Record<string, boolean> }) => (
  <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg border border-stone-200 p-4 max-w-sm">
    <h3 className="font-bold text-stone-900 mb-2 text-sm">System Status</h3>
    <div className="space-y-1 text-xs">
      {Object.entries(statuses).map(([key, ready]) => (
        <div key={key} className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${ready ? 'bg-green-500' : 'bg-amber-500'}`}
          />
          <span className={ready ? 'text-green-700' : 'text-amber-700'}>{key}</span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * MISSING BACKEND NOTICE
 * Shows when backend is not available
 */
export const MissingBackendNotice = () => (
  <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-6">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-amber-900 text-sm mb-1">Backend Service Not Connected</h3>
        <p className="text-amber-800 text-xs">
          The application is running in demo mode with sample data. For full functionality with real
          historical data and AI analysis, please start the backend service:
        </p>
        <pre className="bg-amber-100 p-2 rounded text-xs mt-2 overflow-auto border border-amber-200">
          cd backend && npm start
        </pre>
        <p className="text-amber-700 text-xs mt-2">
          Expected to be available at: <code className="bg-amber-100 px-1">http://localhost:3004</code>
        </p>
      </div>
    </div>
  </div>
);
