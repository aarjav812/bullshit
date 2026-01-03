# 🎯 FactorLens - Application Flow & User Journey

## 📱 Application Navigation Flow

```
┌─────────────────────────────────────────────────────┐
│                    🏠 HOME PAGE                      │
│  ┌────────────────────────────────────────────┐    │
│  │  Select Stock: [RELIANCE ▼]                │    │
│  │  Time Horizon: [3M] [6M] [1Y]              │    │
│  │  [Analyze Stock Button]                    │    │
│  └────────────────────────────────────────────┘    │
│                       ⬇️                            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              📊 DASHBOARD PAGE                       │
│  ┌─────────────────────────────┐                   │
│  │  📈 Price + SMA Chart        │                   │
│  │  📊 RSI Chart                │                   │
│  │  📉 MACD Chart               │                   │
│  │  📊 Volatility Chart         │                   │
│  └─────────────────────────────┘                   │
│           [View Prediction →]                       │
│                       ⬇️                            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│              🔮 PREDICTION PAGE                      │
│  ┌─────────────────────────────────────────────┐   │
│  │  🎯 UP/DOWN Trend Badge                     │   │
│  │  ⚡ Confidence: 78%                         │   │
│  │  💰 Price Range: ₹1800-₹2200               │   │
│  │  📊 Factor Pie Chart:                       │   │
│  │     • Technical: 45%                        │   │
│  │     • Fundamental: 35%                      │   │
│  │     • Sentiment: 20%                        │   │
│  └─────────────────────────────────────────────┘   │
│        [View Detailed Explanation →]                │
│                       ⬇️                            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│             🧠 EXPLANATION PAGE                      │
│  ┌─────────────────────────────────────────────┐   │
│  │  🤖 AI Natural Language Explanation         │   │
│  │  📊 Feature Importance Bar Chart            │   │
│  │  🥇🥈🥉 Top 3 Features Breakdown           │   │
│  │  ⚠️  Risk Considerations                   │   │
│  │  📚 Factor Understanding Guide              │   │
│  └─────────────────────────────────────────────┘   │
│     [← Back] [Analyze Another Stock]                │
└─────────────────────────────────────────────────────┘
```

---

## 🎨 Page-by-Page Feature Breakdown

### 🏠 **HOME PAGE**

**Purpose:** Stock selection and analysis initiation

**Key Elements:**
- Hero section with project description
- Stock dropdown (10 NSE stocks)
- Time horizon buttons (3M/6M/1Y)
- Analyze button with loading animation
- Feature cards (3 columns)
- "How It Works" 4-step process

**User Actions:**
1. Select stock from dropdown
2. Choose time horizon
3. Click "Analyze Stock"
4. Redirects to Dashboard

---

### 📊 **DASHBOARD PAGE**

**Purpose:** Technical analysis visualization

**Charts Included:**

1. **Price Chart with Moving Averages**
   - Line chart showing historical prices
   - 50-day SMA (green dashed)
   - 200-day SMA (orange dashed)
   - 180 days of data
   - Hover tooltips

2. **RSI Chart (Relative Strength Index)**
   - Area chart with gradient fill
   - Purple color scheme
   - Overbought line at 70 (red)
   - Oversold line at 30 (green)
   - 90 days of data

3. **MACD Chart**
   - MACD line (blue)
   - Signal line (red)
   - Histogram bars (green)
   - Zero-line reference
   - 90 days of data

4. **Volatility Chart**
   - Area chart with gradient
   - Orange color scheme
   - Rolling standard deviation
   - 90 days of data

**User Actions:**
- Scroll through charts
- Hover for detailed values
- Click "View Prediction" button

---

### 🔮 **PREDICTION PAGE**

**Purpose:** Display ML prediction results

**Sections:**

1. **Header Card**
   - Stock symbol and name
   - Current price display

2. **Trend Badge (Large)**
   - UP: Green background with ⬆️ icon
   - DOWN: Red background with ⬇️ icon
   - Large, prominent display

3. **Confidence Meter**
   - Percentage display (60-90%)
   - Progress bar visualization
   - Color-coded (green/blue/orange)
   - Interpretation text

4. **Predicted Price Range**
   - Two-column grid
   - Lower bound
   - Upper bound
   - Formatted as ₹XXX

5. **Factor Importance**
   - **Pie Chart** (left side)
     - Technical (blue)
     - Fundamental (green)
     - Sentiment (purple)
   - **Progress Bars** (right side)
     - Three horizontal bars
     - Percentage labels
   - Interpretation box

**User Actions:**
- Review prediction
- Check confidence level
- Understand factor split
- Navigate to explanation

---

### 🧠 **EXPLANATION PAGE**

**Purpose:** Explain why the prediction was made

**Sections:**

1. **AI Explanation Cards**
   - Blue gradient background
   - Brain icon
   - Main explanation paragraph
   - Secondary factors paragraph

2. **Feature Importance Chart**
   - Horizontal bar chart
   - 9 features ranked
   - Color-coded by importance:
     - 75%+ = Green (high)
     - 50-75% = Blue (moderate)
     - 25-50% = Orange (low)
     - <25% = Gray (minimal)

3. **Top 3 Features Breakdown**
   - Medal icons (🥇🥈🥉)
   - Feature name
   - Importance percentage
   - Progress bar

4. **Risk Considerations**
   - Yellow background
   - Alert icon
   - Risk text
   - Important notice box

5. **Understanding Factors Guide**
   - 3-column grid
   - Technical indicators list
   - Fundamental metrics list
   - Sentiment signals list

**User Actions:**
- Read AI explanation
- Review feature rankings
- Understand top contributors
- Consider risk factors
- Go back or analyze new stock

---

## 🎯 User Journey Example

**Scenario:** Analyzing RELIANCE for 6-month prediction

### Step 1: Home (30 seconds)
1. Open app at http://localhost:3000
2. See "FactorLens" branding
3. Select "RELIANCE - Reliance Industries Ltd." from dropdown
4. Choose "6 Months" time horizon
5. Click "Analyze Stock"
6. See loading spinner

### Step 2: Dashboard (2 minutes)
1. Page loads with RELIANCE header
2. Scroll through 4 charts
3. Notice price is above 50-day SMA (bullish)
4. See RSI at 65 (not overbought)
5. MACD shows positive histogram
6. Volatility is moderate
7. Click "View Prediction"

### Step 3: Prediction (1 minute)
1. See large "UP TREND" badge (green)
2. Confidence score: 78%
3. Price range: ₹1800-₹2200
4. Factor breakdown:
   - Technical: 45%
   - Fundamental: 35%
   - Sentiment: 20%
5. Read interpretation: "Technical indicators dominate"
6. Click "View Detailed Explanation"

### Step 4: Explanation (2 minutes)
1. Read AI explanation about moving-average crossover
2. See "SMA 50/200 Crossover" ranked #1 (85% importance)
3. Check top 3 features (gold/silver/bronze)
4. Review risk factors
5. Understand what each factor includes
6. Click "Analyze Another Stock" or go home

**Total Time:** ~5-6 minutes per stock analysis

---

## 🎨 Visual Design Language

### Color Meanings
- **Blue** (#2563eb) → Primary actions, technical
- **Green** (#10b981) → Positive, UP trends, success
- **Red** (#ef4444) → Negative, DOWN trends, danger
- **Orange** (#f59e0b) → Warnings, volatility
- **Purple** (#8b5cf6) → Sentiment, special features
- **Yellow** (background) → Disclaimers, caution

### Icon Usage
- 📈 **TrendingUp** → Bullish, positive movement
- 📉 **TrendingDown** → Bearish, negative movement
- 🧠 **Brain** → AI/ML explanations
- ⚡ **Gauge** → Confidence, metrics
- 🎯 **Target** → Price targets
- 💡 **Lightbulb** → Insights, ideas
- ⚠️ **AlertTriangle** → Warnings, disclaimers
- ℹ️ **Info** → Information, help

### Typography Hierarchy
- **H1** (3xl) → Page titles
- **H2** (2xl) → Section headers
- **H3** (xl) → Subsections
- **Body** (base) → Regular text
- **Small** (sm) → Captions, hints

---

## 📊 Data Flow

```
User Input (Home)
    ↓
Selected: { symbol: "RELIANCE", horizon: "6m" }
    ↓
fetchStockAnalysis() [mockData.js]
    ↓
Generate Mock Data:
  - Historical prices (180 days)
  - RSI values (90 days)
  - MACD values (90 days)
  - Volatility (90 days)
  - Prediction (trend, confidence)
  - Features (9 indicators)
  - Explanation (AI text)
    ↓
State Update (React hooks)
    ↓
Re-render Components
    ↓
Display Charts & Results
```

---

## 🚀 Performance Considerations

### Loading States
- Spinners during data fetch
- Skeleton screens (optional)
- Progress indicators

### Optimization
- Recharts uses canvas rendering
- Large datasets handled efficiently
- Lazy loading for routes
- Memoization for calculations

### Responsiveness
- Mobile-first design
- Grid layouts adapt
- Charts resize automatically
- Touch-friendly buttons

---

## ✅ Quality Checklist

Before presenting/deploying:
- [ ] All pages load without errors
- [ ] Charts render correctly
- [ ] Navigation works smoothly
- [ ] Mobile view looks good
- [ ] All buttons functional
- [ ] Loading states work
- [ ] Disclaimer visible
- [ ] Colors consistent
- [ ] Typography readable
- [ ] No console errors

---

**The application is complete and ready to use!** 🎉
