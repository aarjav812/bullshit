import yfinance as yf
import pandas as pd

def fetch_stock_data(ticker_symbol):
    # 1. Initialize Ticker (Always use .NS for Indian Stocks)
    ticker = yf.Ticker(f"{ticker_symbol}.NS")
    
    # 2. Get Technical Data (1 year of daily prices)
    prices = ticker.history(period="1y")
    
    # 3. Get Fundamental Snapshot
    info = ticker.info
    fundamentals = {
        "Ticker": ticker_symbol,
        "PE_Ratio": info.get("trailingPE"),
        "MarketCap": info.get("marketCap"),
        "ROE": info.get("returnOnEquity"),
        "PB_Ratio": info.get("priceToBook")
    }
    
    return prices, fundamentals