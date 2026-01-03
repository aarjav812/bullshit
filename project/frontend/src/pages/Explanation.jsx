import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Brain, Lightbulb, AlertCircle, ArrowLeft } from 'lucide-react'
import { fetchStockAnalysis, NSE_STOCKS } from '../services/mockData'

function Explanation() {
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
          <p className="text-gray-600">Analyzing features...</p>
        </div>
      </div>
    )
  }

  const features = data.features
  const explanation = data.explanation
  const prediction = data.prediction

  // Get color for bars based on importance
  const getBarColor = (importance) => {
    if (importance >= 75) return '#10b981' // green
    if (importance >= 50) return '#2563eb' // blue
    if (importance >= 25) return '#f59e0b' // orange
    return '#64748b' // gray
  }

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
            <p className="text-sm text-gray-500">Predicted Trend</p>
            <p className={`text-2xl font-bold ${
              prediction.trend === 'UP' ? 'text-success' : 'text-danger'
            }`}>
              {prediction.trend}
            </p>
          </div>
        </div>
      </div>

      {/* Natural Language Explanation */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-md p-6 border border-blue-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">AI Explanation</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed">
              {explanation.mainExplanation}
            </p>
          </div>
          
          <div className="bg-white rounded-lg p-4">
            <p className="text-gray-700 leading-relaxed">
              {explanation.secondaryFactors}
            </p>
          </div>
        </div>
      </div>

      {/* Feature Importance Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="h-6 w-6 text-warning" />
          <h2 className="text-xl font-bold text-gray-900">Feature Importance Ranking</h2>
        </div>
        
        <ResponsiveContainer width="100%" height={400}>
          <BarChart 
            data={features} 
            layout="vertical"
            margin={{ top: 5, right: 30, left: 120, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis 
              dataKey="name" 
              type="category" 
              tick={{ fontSize: 12 }}
              width={110}
            />
            <Tooltip 
              formatter={(value) => `${value.toFixed(2)}%`}
              labelStyle={{ color: '#000' }}
            />
            <Bar dataKey="importance" radius={[0, 8, 8, 0]}>
              {features.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.importance)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        <div className="mt-4 flex justify-center space-x-6 text-sm">
          <span className="flex items-center">
            <div className="w-4 h-4 bg-success rounded mr-2"></div>
            High Impact (75%+)
          </span>
          <span className="flex items-center">
            <div className="w-4 h-4 bg-primary rounded mr-2"></div>
            Moderate (50-75%)
          </span>
          <span className="flex items-center">
            <div className="w-4 h-4 bg-warning rounded mr-2"></div>
            Low (25-50%)
          </span>
          <span className="flex items-center">
            <div className="w-4 h-4 bg-secondary rounded mr-2"></div>
            Minimal (&lt;25%)
          </span>
        </div>
      </div>

      {/* Top Features Breakdown */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Top 3 Contributing Features</h3>
        
        <div className="space-y-4">
          {features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                index === 0 ? 'bg-yellow-400 text-yellow-900' :
                index === 1 ? 'bg-gray-300 text-gray-700' :
                'bg-orange-400 text-orange-900'
              }`}>
                <span className="font-bold text-sm">#{index + 1}</span>
              </div>
              
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{feature.name}</h4>
                  <span className="text-lg font-bold text-primary">{feature.importance.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full"
                    style={{ 
                      width: `${feature.importance}%`,
                      backgroundColor: getBarColor(feature.importance)
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Factors */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          <AlertCircle className="h-6 w-6 text-warning" />
          <h2 className="text-xl font-bold text-gray-900">Risk Considerations</h2>
        </div>
        
        <p className="text-gray-700 leading-relaxed">
          {explanation.riskFactors}
        </p>
        
        <div className="mt-4 p-3 bg-white rounded border border-yellow-300">
          <p className="text-sm text-gray-600">
            <strong>Important:</strong> While the model provides data-driven predictions, 
            market conditions can change rapidly. Always use this as one of many inputs in your 
            investment decision-making process.
          </p>
        </div>
      </div>

      {/* What Influences Each Factor */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Understanding the Factors</h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-primary mb-2">📈 Technical</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Moving Averages (SMA)</li>
              <li>• RSI Momentum</li>
              <li>• MACD Signals</li>
              <li>• Price Volatility</li>
            </ul>
          </div>
          
          <div className="p-4 border border-green-200 rounded-lg">
            <h4 className="font-semibold text-success mb-2">💰 Fundamental</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• P/E Ratio</li>
              <li>• EPS Growth</li>
              <li>• Debt-to-Equity</li>
              <li>• Revenue Trends</li>
            </ul>
          </div>
          
          <div className="p-4 border border-purple-200 rounded-lg">
            <h4 className="font-semibold text-purple-600 mb-2">💭 Sentiment</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• News Sentiment</li>
              <li>• Social Media Buzz</li>
              <li>• Analyst Ratings</li>
              <li>• Market Momentum</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="grid md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate(`/prediction/${symbol}`)}
          className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Prediction</span>
        </button>
        <button
          onClick={() => navigate('/')}
          className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Analyze Another Stock
        </button>
      </div>
    </div>
  )
}

export default Explanation
