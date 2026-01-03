# Team-Encoders

## Members

- Aarjav Jain
- Lavanya Verma
- Bianca Soni

## Mentors

- Anubhav Pandey
- Gurmehar Singh

---

# FactorLens - Multi-Factor ML-Based Stock Trend Prediction

A web-based analytics platform that predicts long-term stock price direction (UP/DOWN) for Indian stocks by combining technical indicators, fundamental metrics, and news sentiment using machine learning.

![FactorLens](https://img.shields.io/badge/Status-Active-success)
![React](https://img.shields.io/badge/React-18.2-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3-blue)

## 🎯 Project Overview

**One-Line Description:**  
A decision-support system that predicts long-term stock trends (3–6 months) for NSE stocks while explaining which factor (Technical/Fundamental/Sentiment) is most influential.

### Key Features

- ✅ **Multi-Factor Analysis**: Combines Technical, Fundamental, and Sentiment indicators
- 🤖 **ML-Based Predictions**: Trend prediction (UP/DOWN) with confidence scores
- 📊 **Interactive Dashboards**: Real-time charts for price, RSI, MACD, and volatility
- 🧠 **Explainable AI**: Shows feature importance and natural language explanations
- 🎨 **Beautiful UI**: Modern, responsive design with Tailwind CSS
- ⚠️ **Educational Focus**: Clear disclaimers - not financial advice

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Modern web browser

### Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd project/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with header/footer
│   ├── pages/
│   │   ├── Home.jsx             # Stock selector page
│   │   ├── Dashboard.jsx        # Technical charts page
│   │   ├── Prediction.jsx       # ML prediction results
│   │   └── Explanation.jsx      # Feature importance & explanations
│   ├── services/
│   │   └── mockData.js          # Mock data service
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🎨 Pages & Features

### 🏠 Home Page
- **Stock Selector**: Dropdown with NSE stocks (RELIANCE, TCS, INFY, etc.)
- **Time Horizon**: Choose 3M, 6M, or 1Y prediction window
- **Analyze Button**: Triggers multi-factor analysis
- **Feature Cards**: Overview of Technical, Fundamental, and Sentiment analysis

### 📊 Dashboard Page
Four interactive charts:
1. **Price Chart**: Historical prices with 50/200-day SMA overlays
2. **RSI Chart**: Relative Strength Index with overbought/oversold levels
3. **MACD Chart**: Moving Average Convergence Divergence with signal line
4. **Volatility Chart**: Rolling standard deviation

### 🔮 Prediction Page
- **Trend Badge**: Large UP/DOWN indicator with icon
- **Confidence Meter**: Visual gauge showing model confidence (60-90%)
- **Predicted Price Range**: Upper and lower bounds
- **Factor Importance**: Pie chart showing Technical/Fundamental/Sentiment split
- **Interpretation**: Automatic explanation of dominant factor

### 🧠 Explanation Page
- **Natural Language Explanation**: AI-generated reasoning
- **Feature Importance Chart**: Horizontal bar chart ranking all features
- **Top 3 Features**: Detailed breakdown with medals
- **Risk Considerations**: Highlighted risk factors
- **Factor Guide**: What each factor category includes

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.2 with Vite
- **Routing**: React Router DOM v6
- **UI Styling**: Tailwind CSS 3.3
- **Charts**: Recharts 2.10
- **Icons**: Lucide React
- **Build Tool**: Vite 5.0

---

## 📊 Data & Indicators

### Technical Indicators
- 50-day & 200-day Simple Moving Averages (SMA)
- Relative Strength Index (RSI-14, RSI-30)
- MACD (Moving Average Convergence Divergence)
- Volatility (Rolling Standard Deviation)

### Fundamental Indicators (Mock)
- P/E Ratio
- EPS Growth
- Debt-to-Equity Ratio
- Revenue Trends

### Sentiment Indicators (Mock)
- News Sentiment (Monthly Average)
- Sentiment Momentum
- Social Media Buzz
- News Volume Spikes

---

## 🎯 Scope & Constraints

### ✅ Included
- NSE stocks (RELIANCE, TCS, INFY, HDFCBANK, etc.)
- Historical data visualization
- Trend prediction (UP/DOWN classification)
- Factor importance analysis
- Educational explanations

### ❌ Excluded
- Buy/Sell signals
- Exact price targets
- Live trading integration
- Real-time data feeds
- Financial advice

---

## 🔧 Configuration

### Tailwind CSS Customization
Edit `tailwind.config.js` to customize colors:
```javascript
colors: {
  primary: '#2563eb',    // Blue
  success: '#10b981',    // Green
  danger: '#ef4444',     // Red
  warning: '#f59e0b'     // Orange
}
```

### Mock Data
The `mockData.js` service generates realistic sample data. To connect to a real backend:
1. Replace `fetchStockAnalysis()` with API calls
2. Update endpoints in `vite.config.js` proxy settings

---

## 📝 Available Scripts

```bash
npm run dev       # Start development server (localhost:3000)
npm run build     # Build for production
npm run preview   # Preview production build
```

---

## 🎓 Educational Use

This platform is designed for:
- Learning multi-factor analysis techniques
- Understanding ML-based stock predictions
- Educational demos and presentations
- Academic projects and research

**Important:** This is NOT financial advice. Always consult qualified professionals before making investment decisions.

---

## 🔮 Future Enhancements

- [ ] Real-time data integration via API
- [ ] User authentication and watchlists
- [ ] Historical prediction accuracy tracking
- [ ] Export reports as PDF
- [ ] Mobile app version
- [ ] Additional Indian stock exchanges (BSE)
- [ ] Comparison of multiple stocks
- [ ] Advanced ML model insights

---

## 📄 License

This project is for educational purposes only.

---

## 👥 Support

For questions or issues:
- Review the code documentation
- Check component comments
- Refer to React and Recharts documentation

---

## ⚠️ Disclaimer

**This platform is for educational and analytical purposes only.**

It does not constitute financial advice, investment recommendations, or trading signals. Stock market investments carry risk. Past performance does not guarantee future results. Always conduct your own research and consult with qualified financial advisors before making any investment decisions.

---

**Built with ❤️ for Indian Stock Markets (NSE)**
