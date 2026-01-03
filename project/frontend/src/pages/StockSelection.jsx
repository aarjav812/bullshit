import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, TrendingUp, ArrowRight } from 'lucide-react'
import { NSE_STOCKS } from '../services/mockData'

function StockSelection() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStock, setSelectedStock] = useState('')
  const [selectedIndex, setSelectedIndex] = useState('nifty50')
  const [timeHorizon, setTimeHorizon] = useState('6m')
  const [loading, setLoading] = useState(false)

  const filteredStocks = NSE_STOCKS.filter(stock =>
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAnalyze = () => {
    if (!selectedStock) {
      alert('Please select a stock')
      return
    }

    setLoading(true)
    setTimeout(() => {
      navigate(`/dashboard/${selectedStock}?horizon=${timeHorizon}&index=${selectedIndex}`)
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/" className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-gray-900">FactorLens</h1>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Select Stock</h1>
        <p className="text-gray-600 mb-8">Choose from NSE listed companies for trend prediction</p>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          {/* Search Stock */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              🔍 Search Stock
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="TCS, INFY, RELIANCE..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Stock Suggestions */}
            {searchTerm && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {filteredStocks.slice(0, 4).map(stock => (
                  <button
                    key={stock.symbol}
                    onClick={() => {
                      setSelectedStock(stock.symbol)
                      setSearchTerm('')
                    }}
                    className={`p-3 rounded-lg text-left transition-colors ${
                      selectedStock === stock.symbol
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="font-semibold">{stock.symbol}</div>
                    <div className="text-xs opacity-75">{stock.name}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Selected Stock Display */}
          {selectedStock && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="font-semibold text-gray-900">
                ✓ {selectedStock} - {NSE_STOCKS.find(s => s.symbol === selectedStock)?.name}
              </div>
            </div>
          )}

          {/* Index Selector */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Index
            </label>
            <select
              value={selectedIndex}
              onChange={(e) => setSelectedIndex(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="nifty50">NIFTY 50</option>
              <option value="nifty100">NIFTY 100</option>
              <option value="nifty200">NIFTY 200</option>
              <option value="sensex">BSE SENSEX</option>
            </select>
          </div>

          {/* Time Horizon */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Time Horizon
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: '3m', label: '3 Months' },
                { value: '6m', label: '6 Months' },
                { value: '1y', label: '1 Year' }
              ].map(horizon => (
                <button
                  key={horizon.value}
                  onClick={() => setTimeHorizon(horizon.value)}
                  className={`py-3 rounded-lg font-semibold transition-colors ${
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

          {/* Analyze Button */}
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
                <span>Analyze Stock</span>
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-gray-700">
            <strong>💡 Tip:</strong> Select a stock from NIFTY 50 index for the most reliable predictions. 
            Our ML model performs best on liquid, well-analyzed stocks.
          </p>
        </div>
      </div>
    </div>
  )
}

export default StockSelection
