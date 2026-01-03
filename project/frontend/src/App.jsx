import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import StockSelection from './pages/StockSelection'
import Dashboard from './pages/Dashboard'
import FactorImportance from './pages/FactorImportance'
import NewsSentiment from './pages/NewsSentiment'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/stocks" element={<StockSelection />} />
      <Route path="/dashboard/:symbol" element={<Dashboard />} />
      <Route path="/factor-importance/:symbol" element={<FactorImportance />} />
      <Route path="/news-sentiment/:symbol" element={<NewsSentiment />} />
    </Routes>
  )
}

export default App
