# 🚀 Quick Start Guide - FactorLens

## Installation & Setup (5 minutes)

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

This will install:
- React & React DOM
- React Router for navigation
- Recharts for beautiful charts
- Tailwind CSS for styling
- Lucide React for icons
- Vite as build tool

### Step 2: Start Development Server
```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

---

## 🎮 Using the Application

### 1️⃣ Home Page (Stock Selection)
- Select a stock from the dropdown (e.g., RELIANCE, TCS, INFY)
- Choose time horizon: 3 Months, 6 Months, or 1 Year
- Click "Analyze Stock" button

### 2️⃣ Dashboard Page (Technical Analysis)
You'll see four charts:
- **Price Chart**: Shows price movement with 50/200-day moving averages
- **RSI Chart**: Momentum indicator (0-100 scale)
- **MACD Chart**: Trend-following momentum indicator
- **Volatility Chart**: Price volatility over time

Click "View Prediction" to see ML results.

### 3️⃣ Prediction Page (ML Results)
- **Trend Badge**: Shows UP ⬆️ or DOWN ⬇️ prediction
- **Confidence Score**: Model confidence percentage (higher = better)
- **Price Range**: Predicted upper and lower bounds
- **Factor Pie Chart**: Shows which factor dominates (Technical/Fundamental/Sentiment)

Click "View Detailed Explanation" for more insights.

### 4️⃣ Explanation Page (AI Insights)
- **Natural Language**: AI explains WHY the prediction was made
- **Feature Ranking**: Bar chart showing importance of each indicator
- **Top 3 Features**: Medal-ranked most influential factors
- **Risk Factors**: Important considerations

---

## 🎨 Customization

### Change Color Theme
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#2563eb',    // Change this
      success: '#10b981',    // And this
      danger: '#ef4444',     // Customize colors
    }
  }
}
```

### Add More Stocks
Edit `frontend/src/services/mockData.js`:
```javascript
export const NSE_STOCKS = [
  { symbol: 'RELIANCE', name: 'Reliance Industries Ltd.' },
  { symbol: 'NEWSTOCK', name: 'Your New Stock' },  // Add here
  // ... more stocks
]
```

---

## 🔌 Connecting to Real Backend

Currently using mock data. To connect to a real API:

1. **Update API endpoint** in `vite.config.js`:
```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://your-backend:8000',  // Change this
      changeOrigin: true
    }
  }
}
```

2. **Replace mock service** in `mockData.js`:
```javascript
export const fetchStockAnalysis = async (symbol, horizon) => {
  const response = await fetch(`/api/analyze/${symbol}?horizon=${horizon}`)
  return await response.json()
}
```

---

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized build in `dist/` folder.

To preview production build:
```bash
npm run preview
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.js
server: {
  port: 3001,  // Use different port
}
```

### Module Not Found
```bash
rm -rf node_modules
npm install
```

### Charts Not Showing
- Check browser console for errors
- Ensure data format matches expected structure
- Verify Recharts is properly installed

---

## 📚 Tech Stack Quick Reference

- **React**: Frontend framework
- **Vite**: Build tool (faster than webpack)
- **Tailwind**: Utility-first CSS
- **Recharts**: Chart library built on D3
- **Lucide**: Beautiful icon set
- **React Router**: Navigation/routing

---

## ✅ Checklist

- [ ] Node.js installed (version 18+)
- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Can access http://localhost:3000
- [ ] Can select stock and see charts
- [ ] Can view predictions
- [ ] Can see explanations

---

## 🎯 Next Steps

1. Explore all 10 NSE stocks
2. Try different time horizons
3. Compare predictions across stocks
4. Modify colors and styling
5. Add your own stocks to the list
6. Connect to real backend API (when ready)

---

## ⚠️ Remember

This is an **educational platform** - not financial advice!

Always:
- Do your own research
- Consult financial advisors
- Understand the risks
- Never invest money you can't afford to lose

---

**Happy Analyzing! 📈🎯**
