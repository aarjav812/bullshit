import streamlit as st
import pandas as pd
import yfinance as yf
import joblib
import plotly.graph_objects as go
import pandas_ta as ta

# 1. Page Setup
st.set_page_config(page_title="Indian Stock AI Predictor", layout="wide")

# Load your trained model
@st.cache_resource # This keeps the model in memory so it's fast
def load_model():
    return joblib.load('stock_model.pkl')

model = load_model()

# 2. Sidebar for Inputs
st.sidebar.header("Stock Selection")
ticker_input = st.sidebar.text_input("Enter NSE Ticker (e.g., RELIANCE, TCS)", "RELIANCE")
ticker_symbol = f"{ticker_input}.NS"

st.sidebar.markdown("---")
st.sidebar.subheader("Model Stats")
st.sidebar.metric(label="Algorithm", value="Random Forest")
st.sidebar.write("Predicting 7-day price movement based on Technicals + Fundamentals.")

# 3. Main Dashboard UI
st.title(f"📈 AI Analysis: {ticker_input}")

if st.sidebar.button("Run AI Analysis"):
    with st.spinner('Analyzing market patterns...'):
        # A. Fetch Real-time Data
        stock = yf.Ticker(ticker_symbol)
        df = stock.history(period="1y")
        info = stock.info

        # B. Calculate Technical Features (Must match your Training features exactly!)
        df['RSI'] = ta.rsi(df['Close'], length=14)
        df['EMA_20'] = ta.ema(df['Close'], length=20)
        df['Distance_from_EMA'] = (df['Close'] - df['EMA_20']) / df['EMA_20']
        
        # C. Get Fundamental Features
        pe_ratio = info.get("trailingPE", 0)
        pb_ratio = info.get("priceToBook", 0)
        roe = info.get("returnOnEquity", 0)

        # D. Prepare the "Input Row" for the AI
        # Note: Order must match your trainer: PE, PB, ROE, RSI, EMA_20, Distance
        latest_data = df.tail(1)
        input_data = pd.DataFrame({
            'PE_Ratio': [pe_ratio],
            'PB_Ratio': [pb_ratio],
            'ROE': [roe],
            'RSI': [latest_data['RSI'].values[0]],
            'EMA_20': [latest_data['EMA_20'].values[0]],
            'Distance_from_EMA': [latest_data['Distance_from_EMA'].values[0]]
        })

        # E. The Prediction
        prediction = model.predict(input_data)[0]
        probability = model.predict_proba(input_data)[0][1] * 100

        # --- DISPLAY RESULTS ---
        col1, col2 = st.columns([2, 1])

        with col1:
            st.subheader("Price Chart")
            fig = go.Figure(data=[go.Candlestick(
                x=df.index, open=df['Open'], high=df['High'],
                low=df['Low'], close=df['Close'], name="Price"
            )])
            fig.update_layout(height=400, template="plotly_dark")
            st.plotly_chart(fig, use_container_width=True)

        with col2:
            st.subheader("AI Recommendation")
            if probability > 60:
                st.success(f"**SIGNAL: BUY**")
            elif probability < 40:
                st.error(f"**SIGNAL: SELL / AVOID**")
            else:
                st.warning(f"**SIGNAL: HOLD**")
            
            st.write(f"Confidence: **{probability:.2f}%**")
            st.markdown("---")
            st.write(f"**Current PE:** {pe_ratio:.2f}")
            st.write(f"**Current PB:** {pb_ratio:.2f}")
            st.write(f"**RSI (14):** {latest_data['RSI'].values[0]:.2f}")

else:
    st.info("Enter a ticker in the sidebar and click 'Run AI Analysis' to see the prediction.")