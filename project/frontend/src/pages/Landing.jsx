import React from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, BarChart3, Brain, ArrowRight, GitBranch } from 'lucide-react'

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-gray-900">FactorLens</h1>
            </Link>
            
            <div className="hidden md:flex space-x-6">
              <a href="#about" className="text-gray-600 hover:text-gray-900">About</a>
              <Link to="/stocks" className="text-gray-600 hover:text-gray-900">Try Prediction</Link>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 flex items-center space-x-1">
                <GitBranch className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-4">
          AI Stock Trend Predictor
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Long-term prediction using ML & analytics for Indian markets
        </p>
        
        <div className="flex justify-center space-x-4 mb-12">
          <Link 
            to="/stocks"
            className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <span>Try Now</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <a 
            href="#methodology"
            className="bg-gray-200 text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-300 transition-colors"
          >
            View Methodology
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Technical Analysis</h3>
              <p className="text-gray-600 text-sm">Charts, SMA, RSI, MACD indicators</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fundamental Analysis</h3>
              <p className="text-gray-600 text-sm">Financials, P/E ratio, growth metrics</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">News Sentiment</h3>
              <p className="text-gray-600 text-sm">NLP analysis, market sentiment</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="methodology" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How It Works</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              1
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Data Collection</h4>
            <p className="text-sm text-gray-600">Gather historical prices and fundamentals</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              2
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Feature Engineering</h4>
            <p className="text-sm text-gray-600">Create technical & fundamental features</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              3
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">ML Training</h4>
            <p className="text-sm text-gray-600">Train models to predict trends</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              4
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Prediction</h4>
            <p className="text-sm text-gray-600">Deliver UP/DOWN trend forecasts</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link 
            to="/stocks"
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
          >
            <span>Start Analyzing</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">FactorLens</h4>
              <p className="text-gray-400">Multi-factor stock prediction platform</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li><a href="#about" className="hover:text-white">About</a></li>
                <li><a href="#methodology" className="hover:text-white">Methodology</a></li>
                <li><a href="https://github.com" className="hover:text-white">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Data Sources</h4>
              <p className="text-gray-400 text-sm">NSE APIs, Financial databases, News feeds</p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p className="mb-4">
              <strong>Disclaimer:</strong> This platform is for educational purposes only. 
              It does not constitute financial advice. Always consult qualified advisors before investing.
            </p>
            <p>&copy; 2026 FactorLens. Built for Indian Stock Markets (NSE)</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
