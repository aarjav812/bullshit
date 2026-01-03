import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, MessageCircle, ArrowLeft } from 'lucide-react'
import { NSE_STOCKS } from '../services/mockData'

function NewsSentiment() {
  const { symbol } = useParams()
  const stockInfo = NSE_STOCKS.find(s => s.symbol === symbol)

  // Generate monthly sentiment data
  const sentimentData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    sentiment: Math.random() * 100
  }))

  // Sample news headlines
  const newsHeadlines = [
    { title: 'RBI keeps rates unchanged', sentiment: 'Positive', icon: '📈' },
    { title: 'IT sector faces slowdown', sentiment: 'Negative', icon: '📉' },
    { title: 'Strong Q3 results announced', sentiment: 'Positive', icon: '📈' },
    { title: 'Regulatory concerns emerge', sentiment: 'Negative', icon: '📉' },
    { title: 'Expansion into new markets', sentiment: 'Positive', icon: '📈' },
    { title: 'Supply chain disruptions', sentiment: 'Negative', icon: '📉' }
  ]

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
          <h1 className="text-3xl font-bold text-gray-900">News & Sentiment</h1>
          <p className="text-gray-600 mt-2">{symbol} - {stockInfo?.name}</p>
        </div>

        {/* Monthly Sentiment Graph */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">📅 Monthly Sentiment Graph</h2>
          
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={sentimentData}>
              <defs>
                <linearGradient id="sentimentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
              <Area 
                type="monotone" 
                dataKey="sentiment" 
                stroke="#8b5cf6" 
                fill="url(#sentimentGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="mt-4 p-3 bg-purple-50 rounded border border-purple-200">
            <p className="text-sm text-gray-700">
              <strong>Current Sentiment:</strong> {sentimentData[sentimentData.length - 1].sentiment > 50 ? '✅ Positive' : '❌ Negative'} 
              ({sentimentData[sentimentData.length - 1].sentiment.toFixed(1)}%)
            </p>
          </div>
        </div>

        {/* Headlines */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">📰 Headlines</h2>

          <div className="space-y-3">
            {newsHeadlines.map((news, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-lg border-l-4 ${
                  news.sentiment === 'Positive'
                    ? 'bg-green-50 border-success'
                    : 'bg-red-50 border-danger'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{news.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{news.title}</p>
                      <p className={`text-xs font-semibold ${
                        news.sentiment === 'Positive' ? 'text-success' : 'text-danger'
                      }`}>
                        {news.sentiment}
                      </p>
                    </div>
                  </div>
                  <MessageCircle className={`h-5 w-5 ${
                    news.sentiment === 'Positive' ? 'text-success' : 'text-danger'
                  }`} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded">
            <p className="text-sm text-gray-700">
              <strong>📊 Sentiment Distribution:</strong> {Math.round(newsHeadlines.filter(n => n.sentiment === 'Positive').length / newsHeadlines.length * 100)}% Positive, {Math.round(newsHeadlines.filter(n => n.sentiment === 'Negative').length / newsHeadlines.length * 100)}% Negative
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex space-x-4">
          <Link
            to={`/factor-importance/${symbol}`}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Factors</span>
          </Link>
          <Link
            to="/stocks"
            className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Analyze Another Stock
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NewsSentiment
