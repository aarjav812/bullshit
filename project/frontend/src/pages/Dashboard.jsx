import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react'
import { fetchStockAnalysis, NSE_STOCKS } from '../services/mockData'

function Dashboard() {
  const { symbol } = useParams()
  const [searchParams] = useSearchParams()
  const horizon = searchParams.get('horizon') || '6m'

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  const stockInfo = NSE_STOCKS.find(s => s.symbol === symbol)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      const result = await fetchStockAnalysis(symbol, horizon)
      setData(result)
      setLoading(false)
    }
    loadData()
  }, [symbol, horizon])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin h-14 w-14 rounded-full border-4 border-primary/30 border-t-primary mx-auto" />
          <p className="text-gray-600 text-sm">Loading technical analysis…</p>
        </div>
      </div>
    )
  }

  const prediction = data.prediction
  const isUptrend = prediction.trend === 'UP'

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              FactorLens
            </span>
          </Link>
          <div className="text-right">
            <div className="text-xl font-semibold text-gray-900">{symbol}</div>
            <div className="text-xs text-gray-500">{stockInfo?.name}</div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">

        {/* Chart Card */}
        <div className="bg-white rounded-2xl shadow-lg ring-1 ring-gray-200 p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            Price Chart (50 / 200 SMA)
          </h2>

          <ResponsiveContainer width="100%" height={420}>
            <LineChart data={data.historical}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickFormatter={v => new Date(v).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Tooltip
                formatter={v => `₹${v.toFixed(2)}`}
                labelFormatter={v => new Date(v).toLocaleDateString()}
              />
              <Legend />
              <Line type="monotone" dataKey="close" stroke="#2563eb" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="sma50" stroke="#10b981" strokeDasharray="5 5" dot={false} />
              <Line type="monotone" dataKey="sma200" stroke="#f59e0b" strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Prediction + Factors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Prediction */}
          <div className="bg-white rounded-2xl shadow-lg ring-1 ring-gray-200 p-6 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">ML Prediction</h3>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Trend</span>
              <span
                className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-semibold
                ${isUptrend ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
              >
                {isUptrend ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {prediction.trend}
              </span>
            </div>

            {/* Confidence */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Confidence</span>
                <span className="font-semibold">{prediction.confidence}%</span>
              </div>
              <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    prediction.confidence > 75
                      ? 'bg-green-500'
                      : prediction.confidence > 60
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${prediction.confidence}%` }}
                />
              </div>
            </div>

            {/* Return */}
            <div className="pt-4 border-t text-sm flex justify-between">
              <span className="text-gray-600">Expected Return</span>
              <span className={`font-bold ${prediction.expectedReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {prediction.expectedReturn >= 0 && '+'}
                {prediction.expectedReturn.toFixed(2)}%
              </span>
            </div>
          </div>

          {/* Factors */}
          <div className="bg-white rounded-2xl shadow-lg ring-1 ring-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Factor Summary</h3>

            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              {[
                { label: 'Technical', value: prediction.technicalScore, color: 'blue' },
                { label: 'Fundamental', value: prediction.fundamentalScore, color: 'green' },
                { label: 'Sentiment', value: prediction.sentimentScore, color: 'purple' },
              ].map(f => (
                <div key={f.label} className="rounded-xl p-4 bg-gray-50 hover:shadow transition">
                  <div className={`text-2xl font-bold text-${f.color}-600`}>
                    {f.value}%
                  </div>
                  <div className="text-xs font-medium text-gray-600 mt-1">
                    {f.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              to: `/factor-importance/${symbol}?horizon=${horizon}`,
              label: 'View Factor Importance',
              color: 'bg-primary hover:bg-blue-700'
            },
            {
              to: `/news-sentiment/${symbol}?horizon=${horizon}`,
              label: 'View News & Sentiment',
              color: 'bg-purple-600 hover:bg-purple-700'
            }
          ].map(btn => (
            <Link
              key={btn.label}
              to={btn.to}
              className={`${btn.color} text-white px-6 py-4 rounded-xl shadow-lg flex items-center justify-between transition hover:-translate-y-0.5`}
            >
              <span className="font-semibold">{btn.label}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
