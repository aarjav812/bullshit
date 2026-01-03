import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { TrendingUp, AlertTriangle } from 'lucide-react'

function Layout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FactorLens</h1>
                <p className="text-xs text-gray-500">Multi-Factor Stock Analysis</p>
              </div>
            </Link>
            
            <nav className="hidden md:flex space-x-8">
              <Link 
                to="/" 
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  location.pathname === '/' 
                    ? 'bg-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Home
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer with Disclaimer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-start space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">
                Educational & Analytical Purpose Only
              </h3>
              <p className="text-sm text-gray-600">
                This platform is for educational and analytical purposes only. It does not constitute 
                financial advice, investment recommendations, or trading signals. Always conduct your 
                own research and consult with qualified financial advisors before making investment decisions. 
                Past performance does not guarantee future results.
              </p>
            </div>
          </div>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>© 2026 FactorLens. Built for Indian Stock Markets (NSE)</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
