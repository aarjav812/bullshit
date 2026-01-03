import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts'
import { TrendingUp, ArrowLeft } from 'lucide-react'
import { fetchStockAnalysis, NSE_STOCKS } from '../services/mockData'

function FactorImportance() {
  const { symbol } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  const stockInfo = NSE_STOCKS.find(s => s.symbol === symbol)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      const result = await fetchStockAnalysis(symbol)
      setData(result)
      setLoading(false)
    }

    loadData()
  }, [symbol])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading factor analysis...</p>
        </div>
      </div>
    )
  }

  const factorData = [
    { name: 'Technical', value: data.prediction.factors.technical },
    { name: 'Fundamental', value: data.prediction.factors.fundamental },
    { name: 'Sentiment', value: data.prediction.factors.sentiment }
  ]

  const colors = ['#2563eb', '#10b981', '#8b5cf6']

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
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Factor Importance</h1>
          <p className="text-gray-600 mt-2">{symbol} - {stockInfo?.name}</p>
        </div>

        {/* Factor Chart */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">📊 Bar Chart</h2>
          
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={factorData} layout="vertical" margin={{ left: 120, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="name" type="category" />
              <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
              <Bar dataKey="value" fill="#2563eb" radius={[0, 8, 8, 0]}>
                {factorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="mt-6 flex justify-center space-x-6">
            {factorData.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <div 
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: colors[idx] }}
                ></div>
                <span className="text-sm font-semibold">{item.name}: {item.value.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Features */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">🔍 Top Features</h2>

          <div className="space-y-4">
            <div className="flex items-center p-4 bg-blue-50 rounded-lg border-l-4 border-primary">
              <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center mr-4 font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">RSI (14)</h3>
                <p className="text-sm text-gray-600">Relative Strength Index - momentum indicator</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-green-50 rounded-lg border-l-4 border-success">
              <div className="w-10 h-10 bg-success text-white rounded-full flex items-center justify-center mr-4 font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">SMA200</h3>
                <p className="text-sm text-gray-600">200-day Simple Moving Average - long-term trend</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-purple-50 rounded-lg border-l-4 border-purple-600">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4 font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">P/E Ratio</h3>
                <p className="text-sm text-gray-600">Price-to-Earnings ratio - valuation metric</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-orange-50 rounded-lg border-l-4 border-warning">
              <div className="w-10 h-10 bg-warning text-white rounded-full flex items-center justify-center mr-4 font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Avg Sentiment</h3>
                <p className="text-sm text-gray-600">Average market sentiment from news and social media</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex space-x-4">
          <Link
            to={`/dashboard/${symbol}`}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </Link>
          <Link
            to={`/news-sentiment/${symbol}`}
            className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            News Sentiment →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default FactorImportance
