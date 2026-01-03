import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, TrendingUp, BarChart3, Brain, Info } from 'lucide-react'
import { NSE_STOCKS, TIME_HORIZONS } from '../services/mockData'

function Home() {
  const navigate = useNavigate()
  const [selectedStock, setSelectedStock] = useState('')
  const [timeHorizon, setTimeHorizon] = useState('6m')
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!selectedStock) {
      alert('Please select a stock to analyze')
      return
    }

    setLoading(true)
    
    // Simulate loading
    setTimeout(() => {
      navigate(`/dashboard/${selectedStock}?horizon=${timeHorizon}`)
      setLoading(false)
    }, 500)
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-gray-900">
          Intelligent Stock Trend Prediction
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Combine technical indicators, fundamental metrics, and news sentiment 
          to predict long-term stock trends with machine learning
        </p>
      </div>

      {/* Stock Selector Card */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Stock (NSE)
            </label>
            <select
              value={selectedStock}
              onChange={(e) => setSelectedStock(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Choose a stock...</option>
              {NSE_STOCKS.map(stock => (
                <option key={stock.symbol} value={stock.symbol}>
                  {stock.symbol} - {stock.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Horizon
            </label>
            <div className="grid grid-cols-3 gap-3">
              {TIME_HORIZONS.map(horizon => (
                <button
                  key={horizon.value}
                  onClick={() => setTimeHorizon(horizon.value)}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    timeHorizon === horizon.value
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {horizon.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !selectedStock}
            className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Search className="h-5 w-5" />
                <span>Analyze Stock</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Technical Analysis
          </h3>
          <p className="text-gray-600">
            SMA, RSI, MACD, volatility metrics and price action patterns
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <BarChart3 className="h-6 w-6 text-success" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Fundamental Metrics
          </h3>
          <p className="text-gray-600">
            Valuation ratios, growth indicators, and financial stability
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <Brain className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Sentiment Analysis
          </h3>
          <p className="text-gray-600">
            News sentiment, social media momentum, and market buzz
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center space-x-2 mb-6">
          <Info className="h-6 w-6 text-primary" />
          <h3 className="text-2xl font-bold text-gray-900">How It Works</h3>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              1
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Select Stock</h4>
            <p className="text-sm text-gray-600">Choose from NSE listed stocks</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              2
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">ML Analysis</h4>
            <p className="text-sm text-gray-600">AI processes multiple factors</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              3
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">View Prediction</h4>
            <p className="text-sm text-gray-600">UP/DOWN trend with confidence</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              4
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Understand Why</h4>
            <p className="text-sm text-gray-600">Factor importance explained</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
