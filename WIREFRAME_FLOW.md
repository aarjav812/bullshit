# 🎯 FactorLens - Updated Navigation Flow

## New Application Flow

```
┌─────────────────────────────────────────────────────┐
│                 🏠 LANDING PAGE                      │
│  ┌──────────────────────────────────────────────┐   │
│  │ Navbar: Logo | About | Try | GitHub          │   │
│  │                                               │   │
│  │ 🚀 AI Stock Trend Predictor (India)          │   │
│  │ "Long-term prediction using ML & analytics"  │   │
│  │                                               │   │
│  │ [ Try Now ]   [ View Methodology ]           │   │
│  │                                               │   │
│  │ Features: 🔹 Technical | 🔹 Fundamental | 🔹 Sentiment │
│  │                                               │   │
│  │ How It Works:                                 │   │
│  │ 1️⃣ Data 2️⃣ Features 3️⃣ ML 4️⃣ Prediction    │   │
│  │                                               │   │
│  │ Footer: Team | Disclaimer | Data Sources    │   │
│  └──────────────────────────────────────────────┘   │
│                    ⬇️ [Try Now]                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│         🔍 STOCK SELECTION PAGE                      │
│  ┌──────────────────────────────────────────────┐   │
│  │ Navbar                                         │   │
│  │                                               │   │
│  │ Select Stock                                  │   │
│  │                                               │   │
│  │ 🔍 Search: [TCS / INFY / RELIANCE]           │   │
│  │    Stock suggestions appear below            │   │
│  │                                               │   │
│  │ Index: [ NIFTY 50 ▼]                         │   │
│  │                                               │   │
│  │ Time Horizon: [ 3M ] [ 6M ]* [ 1Y ]          │   │
│  │                                               │   │
│  │ ✓ RELIANCE - Reliance Industries Ltd.        │   │
│  │                                               │   │
│  │ [ Analyze Stock → ]                          │   │
│  └──────────────────────────────────────────────┘   │
│                    ⬇️                                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│       📊 STOCK DASHBOARD PAGE (MAIN)                 │
│  ┌──────────────────────────────────────────────┐   │
│  │ Navbar: FactorLens | RELIANCE (Reliance Inc) │   │
│  │                                               │   │
│  │ 📈 Price Chart (with SMA50/200/RSI/MACD buttons) │
│  │ [Line chart showing historical price data]   │   │
│  │                                               │   │
│  │ 🤖 Prediction Card                           │   │
│  │ Prediction: ⬆️ UP    Confidence: 74%         │   │
│  │                                               │   │
│  │ 🧠 Factor Summary                            │   │
│  │ Technical: Bullish (45%)                      │   │
│  │ Fundamental: Neutral (35%)                    │   │
│  │ Sentiment: Bearish (20%)                      │   │
│  │                                               │   │
│  │ [ View Factor Importance ] [ News Sentiment ]│   │
│  └──────────────────────────────────────────────┘   │
│                  ⬇️              ⬇️                   │
└─────────────────────────────────────────────────────┘
        ↙️                            ↘️
┌─────────────────────────┐  ┌──────────────────────────┐
│FACTOR IMPORTANCE PAGE   │  │NEWS & SENTIMENT PAGE     │
│──────────────────────   │  │──────────────────────     │
│📊 Bar Chart:            │  │📅 Monthly Sentiment Graph│
│Technical ██████ 45%     │  │[Area chart showing trend]│
│Fundamental ████ 35%     │  │                           │
│Sentiment ██ 20%         │  │📰 Headlines               │
│                         │  │• RBI keeps rates (✅+)    │
│🔍 Top Features:        │  │• IT slowdown (❌-)        │
│1️⃣ RSI (14)             │  │• Q3 results (✅+)         │
│2️⃣ SMA200               │  │• Regulatory (❌-)         │
│3️⃣ P/E Ratio            │  │• New markets (✅+)        │
│4️⃣ Avg Sentiment        │  │• Supply chain (❌-)       │
│                         │  │                           │
│[← Back] [Sentiment →]   │  │[← Factors] [New Stock] │
└─────────────────────────┘  └──────────────────────────┘
```

---

## 📱 Page Details

### PAGE 1: LANDING PAGE
**Components:**
- Responsive navbar with logo
- Hero section with tagline
- CTA buttons (Try Now, View Methodology)
- 3 feature cards (Technical, Fundamental, Sentiment)
- 4-step "How It Works" timeline
- Footer with team, disclaimer, data sources

**Routes:**
- `/` → Landing page (default)
- `/stocks` → Stock Selection (via Try Now button)

---

### PAGE 2: STOCK SELECTION PAGE
**Components:**
- Navbar
- Search bar with real-time suggestions
- Index dropdown (NIFTY 50, 100, 200, SENSEX)
- Time horizon buttons (3M, 6M, 1Y)
- Selected stock display card
- Analyze button with loading state
- Tip box

**Features:**
- Autocomplete search functionality
- Visual feedback for selected options
- Responsive design

**Routes:**
- `/stocks` → Stock Selection page
- `/dashboard/:symbol` → Dashboard (via Analyze button)

---

### PAGE 3: STOCK DASHBOARD PAGE (MAIN PAGE)
**Components:**
- Navbar with stock info
- Price chart with toggle buttons (SMA50, SMA200, RSI, MACD)
- Prediction card (UP/DOWN badge with confidence)
- 3-column factor summary (Technical/Fundamental/Sentiment)
- Action buttons

**Features:**
- Real-time prediction display
- Sentiment categorization (Bullish/Neutral/Bearish)
- Navigation to detailed pages

**Routes:**
- `/dashboard/:symbol` → Stock Dashboard
- `/factor-importance/:symbol` → Factor page (via button)
- `/news-sentiment/:symbol` → Sentiment page (via button)

---

### PAGE 4: FACTOR IMPORTANCE PAGE
**Components:**
- Navbar
- Horizontal bar chart (Technical/Fundamental/Sentiment)
- Colored legend
- Numbered top 4 features
- Navigation buttons

**Data:**
- 3-factor breakdown percentages
- Feature descriptions
- Implementation details

**Routes:**
- `/factor-importance/:symbol` → Factor page
- `/news-sentiment/:symbol` → Sentiment page (via button)
- `/dashboard/:symbol` → Back to Dashboard

---

### PAGE 5: NEWS & SENTIMENT PAGE
**Components:**
- Navbar
- Monthly sentiment area chart
- Current sentiment indicator
- News headlines (6 items)
- Sentiment distribution stats
- Navigation buttons

**Features:**
- Positive/Negative color coding
- Icons for visual appeal
- Sentiment percentage display

**Routes:**
- `/news-sentiment/:symbol` → Sentiment page
- `/stocks` → New analysis (via button)
- `/factor-importance/:symbol` → Back to Factors

---

## 🔄 Complete User Journey

**Time to Complete:** ~3-5 minutes per stock

### Step 1: Landing (30 seconds)
1. User arrives at `/`
2. Reads about FactorLens
3. Clicks "Try Now" button
4. Navigates to `/stocks`

### Step 2: Stock Selection (1 minute)
1. Searches for stock (e.g., "RELIANCE")
2. Selects from suggestions
3. Chooses index (NIFTY 50)
4. Picks time horizon (6 months)
5. Clicks "Analyze Stock"
6. Navigates to `/dashboard/RELIANCE`

### Step 3: Dashboard Analysis (1-2 minutes)
1. Views price chart with indicators
2. Sees prediction card (UP with 74% confidence)
3. Reads factor summary (Technical/Fundamental/Sentiment)
4. Clicks "View Factor Importance" or "News Sentiment"
5. Navigates to `/factor-importance/RELIANCE` or `/news-sentiment/RELIANCE`

### Step 4a: Factor Deep Dive (1 minute)
1. Views bar chart of 3 factors
2. Reads top 4 features explanation
3. Returns to dashboard or goes to sentiment
4. Navigates between pages

### Step 4b: Sentiment Analysis (1 minute)
1. Views monthly sentiment trend
2. Reads current sentiment
3. Reviews news headlines
4. Sees sentiment distribution
5. Chooses to analyze another stock

### Final: Return to Selection
- Can analyze another stock from sentiment page
- Or start fresh from landing page

---

## 🎨 Design Consistency

### Color Usage
- **Primary Blue (#2563eb)**: Buttons, technical factors
- **Success Green (#10b981)**: UP trends, positive sentiment
- **Danger Red (#ef4444)**: DOWN trends, negative sentiment
- **Warning Orange (#f59e0b)**: Alerts, caution
- **Purple (#8b5cf6)**: Sentiment, special features

### Navigation Pattern
All pages have:
- Top navbar with logo
- Back buttons where applicable
- Forward navigation buttons
- Clear page titles
- Context information

### Mobile Responsive
- Navbar stacks on mobile
- Charts resize automatically
- Buttons stack vertically on small screens
- Touch-friendly spacing

---

## ✅ Feature Checklist

- [x] Landing page with features
- [x] Stock search with autocomplete
- [x] Index selector
- [x] Time horizon picker
- [x] Price chart display
- [x] Prediction badge
- [x] Factor summary cards
- [x] Factor importance bar chart
- [x] Top features list
- [x] Sentiment area chart
- [x] News headlines
- [x] Sentiment distribution
- [x] Full navigation flow
- [x] Loading states
- [x] Responsive design

---

## 🚀 URL Structure

```
/ → Landing page
/stocks → Stock selection
/dashboard/:symbol → Main analysis dashboard
/factor-importance/:symbol → Factor analysis
/news-sentiment/:symbol → Sentiment analysis
```

Example: `/dashboard/RELIANCE?horizon=6m`

---

**The new wireframe is fully implemented!** 🎉
