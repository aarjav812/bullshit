// Mock data service for demonstration
export const NSE_STOCKS = [
  { symbol: 'RELIANCE', name: 'Reliance Industries Ltd.' },
  { symbol: 'TCS', name: 'Tata Consultancy Services Ltd.' },
  { symbol: 'INFY', name: 'Infosys Ltd.' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd.' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank Ltd.' },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever Ltd.' },
  { symbol: 'ITC', name: 'ITC Ltd.' },
  { symbol: 'SBIN', name: 'State Bank of India' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel Ltd.' },
  { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank Ltd.' }
]

export const TIME_HORIZONS = [
  { value: '3m', label: '3 Months' },
  { value: '6m', label: '6 Months' },
  { value: '1y', label: '1 Year' }
]

// Generate mock historical data
export const generateHistoricalData = (symbol) => {
  const data = []
  const basePrice = Math.random() * 1000 + 500
  let price = basePrice
  
  for (let i = 180; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    price = price + (Math.random() - 0.5) * 20
    const close = parseFloat(price.toFixed(2))
    const sma50 = close + (Math.random() - 0.5) * 10
    const sma200 = close + (Math.random() - 0.5) * 15
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: close,
      close,
      sma50: parseFloat(sma50.toFixed(2)),
      sma200: parseFloat(sma200.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000
    })
  }
  
  return data
}

// Generate RSI data
export const generateRSIData = () => {
  const data = []
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    data.push({
      date: date.toISOString().split('T')[0],
      rsi: Math.random() * 100
    })
  }
  
  return data
}

// Generate MACD data
export const generateMACDData = () => {
  const data = []
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    const macd = (Math.random() - 0.5) * 20
    const signal = macd + (Math.random() - 0.5) * 5
    
    data.push({
      date: date.toISOString().split('T')[0],
      macd: parseFloat(macd.toFixed(2)),
      signal: parseFloat(signal.toFixed(2)),
      histogram: parseFloat((macd - signal).toFixed(2))
    })
  }
  
  return data
}

// Generate volatility data
export const generateVolatilityData = () => {
  const data = []
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    
    data.push({
      date: date.toISOString().split('T')[0],
      volatility: Math.random() * 5 + 1
    })
  }
  
  return data
}

// Generate prediction data
export const generatePrediction = (symbol) => {
  const trends = ['UP', 'DOWN']
  const trend = trends[Math.floor(Math.random() * trends.length)]
  const confidence = Math.random() * 30 + 60 // 60-90%
  const expectedReturn = Math.random() * 14 - 2 // -2% to +12%
  
  const technical = Math.random() * 100
  const fundamental = Math.random() * (100 - technical)
  const sentiment = 100 - technical - fundamental
  const technicalScore = parseFloat(technical.toFixed(2))
  const fundamentalScore = parseFloat(fundamental.toFixed(2))
  const sentimentScore = parseFloat(sentiment.toFixed(2))
  
  return {
    symbol,
    trend,
    confidence: parseFloat(confidence.toFixed(2)),
    expectedReturn: parseFloat(expectedReturn.toFixed(2)),
    technicalScore,
    fundamentalScore,
    sentimentScore,
    factors: {
      technical: technicalScore,
      fundamental: fundamentalScore,
      sentiment: sentimentScore
    },
    currentPrice: (Math.random() * 1000 + 500).toFixed(2),
    predictedRange: trend === 'UP' 
      ? { low: 1800, high: 2200 }
      : { low: 1400, high: 1600 }
  }
}

// Generate feature importance
export const generateFeatureImportance = (symbol) => {
  const features = [
    { name: 'SMA 50/200 Crossover', importance: Math.random() * 100 },
    { name: 'RSI (14)', importance: Math.random() * 100 },
    { name: 'MACD Signal', importance: Math.random() * 100 },
    { name: 'Volatility', importance: Math.random() * 100 },
    { name: 'P/E Ratio', importance: Math.random() * 100 },
    { name: 'EPS Growth', importance: Math.random() * 100 },
    { name: 'Debt-to-Equity', importance: Math.random() * 100 },
    { name: 'News Sentiment', importance: Math.random() * 100 },
    { name: 'Sentiment Momentum', importance: Math.random() * 100 }
  ]
  
  // Sort by importance
  features.sort((a, b) => b.importance - a.importance)
  
  return features.map(f => ({
    ...f,
    importance: parseFloat(f.importance.toFixed(2))
  }))
}

// Generate explanation
export const generateExplanation = (prediction) => {
  const dominantFactor = Object.keys(prediction.factors).reduce((a, b) => 
    prediction.factors[a] > prediction.factors[b] ? a : b
  )
  
  const explanations = {
    technical: "Technical indicators currently dominate due to strong moving-average crossover and bullish MACD signals. The 50-day SMA has crossed above the 200-day SMA (Golden Cross), indicating potential upward momentum.",
    fundamental: "Fundamental metrics are the primary driver, with strong EPS growth and improving debt-to-equity ratios. The company shows solid financial health and valuation appears attractive relative to peers.",
    sentiment: "Market sentiment is the key factor, with predominantly positive news coverage and increasing social media momentum. Recent announcements and analyst upgrades have boosted investor confidence."
  }
  
  return {
    mainExplanation: explanations[dominantFactor],
    secondaryFactors: `However, ${dominantFactor === 'technical' ? 'fundamental' : 'technical'} factors also support this prediction with ${prediction.factors[dominantFactor === 'technical' ? 'fundamental' : 'technical']}% contribution.`,
    riskFactors: prediction.trend === 'UP' 
      ? "Risks include broader market volatility and potential profit-booking at resistance levels."
      : "Downside risks include technical breakdown below key support levels and deteriorating fundamentals."
  }
}

// Simulate API call
export const fetchStockAnalysis = async (symbol, horizon) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  const prediction = generatePrediction(symbol)
  
  return {
    historical: generateHistoricalData(symbol),
    rsi: generateRSIData(),
    macd: generateMACDData(),
    volatility: generateVolatilityData(),
    prediction,
    features: generateFeatureImportance(symbol),
    explanation: generateExplanation(prediction)
  }
}
