import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { TrendingUp, TrendingDown, ArrowRight, Target, Gauge } from 'lucide-react'
import { fetchStockAnalysis, NSE_STOCKS } from '../services/mockData'

function Prediction() {
  const { symbol } = useParams()
  const navigate = useNavigate()
  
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
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
          <p className="text-gray-600">Generating prediction...</p>
        </div>
      </div>
    )
  }

  const prediction = data.prediction
  const isUptrend = prediction.trend === 'UP'

  // Prepare data for pie chart
  const pieData = [
    { name: 'Technical', value: prediction.factors.technical, color: '#2563eb' },
    { name: 'Fundamental', value: prediction.factors.fundamental, color: '#10b981' },
    { name: 'Sentiment', value: prediction.factors.sentiment, color: '#8b5cf6' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{symbol}</h1>
            <p className="text-gray-600">{stockInfo?.name}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Current Price</p>
            <p className="text-2xl font-bold text-gray-900">₹{prediction.currentPrice}</p>
          </div>
        </div>
      </div>

      {/* Trend Prediction */}
      <div className={`rounded-lg shadow-lg p-8 ${
        isUptrend ? 'bg-gradient-to-br from-green-50 to-green-100' : 'bg-gradient-to-br from-red-50 to-red-100'
      }`}>
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            {isUptrend ? (
              <div className="w-24 h-24 bg-success rounded-full flex items-center justify-center">
                <TrendingUp className="h-12 w-12 text-white" />
              </div>
            ) : (
              <div className="w-24 h-24 bg-danger rounded-full flex items-center justify-center">
                <TrendingDown className="h-12 w-12 text-white" />
              </div>
            )}
          </div>
          
          <div>
            <h2 className="text-4xl font-bold mb-2" style={{ color: isUptrend ? '#10b981' : '#ef4444' }}>
              {prediction.trend} TREND
            </h2>
            <p className="text-lg text-gray-700">
              Long-term prediction for the next 3-6 months
            </p>
          </div>
        </div>
      </div>

      {/* Confidence Meter */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Gauge className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-bold text-gray-900">Confidence Score</h2>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Model Confidence</span>
            <span className="text-2xl font-bold text-primary">{prediction.confidence}%</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className={`h-4 rounded-full transition-all ${
                prediction.confidence >= 80 ? 'bg-success' :
                prediction.confidence >= 60 ? 'bg-primary' :
                'bg-warning'
              }`}
              style={{ width: `${prediction.confidence}%` }}
            ></div>
          </div>
          
          <p className="text-sm text-gray-600 mt-2">
            {prediction.confidence >= 80 && "High confidence - Strong signal across multiple factors"}
            {prediction.confidence >= 60 && prediction.confidence < 80 && "Moderate confidence - Multiple factors support this prediction"}
            {prediction.confidence < 60 && "Lower confidence - Mixed signals from different factors"}
          </p>
        </div>
      </div>

      {/* Predicted Range */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Target className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-bold text-gray-900">Predicted Price Range</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-1">Lower Bound</p>
            <p className="text-2xl font-bold text-gray-900">₹{prediction.predictedRange.low}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-1">Upper Bound</p>
            <p className="text-2xl font-bold text-gray-900">₹{prediction.predictedRange.high}</p>
          </div>
        </div>
      </div>

      {/* Factor Importance */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
          Factor Importance Distribution
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Pie Chart */}
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Factor Breakdown */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Technical Indicators</span>
                <span className="text-lg font-bold text-primary">{prediction.factors.technical.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-primary h-3 rounded-full"
                  style={{ width: `${prediction.factors.technical}%` }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Fundamental Metrics</span>
                <span className="text-lg font-bold text-success">{prediction.factors.fundamental.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-success h-3 rounded-full"
                  style={{ width: `${prediction.factors.fundamental}%` }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-700">Sentiment Analysis</span>
                <span className="text-lg font-bold text-purple-600">{prediction.factors.sentiment.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-purple-600 h-3 rounded-full"
                  style={{ width: `${prediction.factors.sentiment}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>Interpretation:</strong> The {
              pieData.reduce((max, item) => item.value > max.value ? item : max).name
            } factor has the highest influence ({
              pieData.reduce((max, item) => item.value > max.value ? item : max).value.toFixed(1)
            }%) on this prediction, indicating it is the primary driver of the forecasted trend.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate(`/dashboard/${symbol}`)}
          className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          ← Back to Dashboard
        </button>
        <button
          onClick={() => navigate(`/explanation/${symbol}`)}
          className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <span>View Detailed Explanation</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default Prediction
