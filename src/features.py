import pandas_ta as ta
import pandas as pd

def add_technical_indicators(df):
    # 1. RSI (Relative Strength Index) - Tells us if stock is Overbought (>70) or Oversold (<30)
    df['RSI'] = ta.rsi(df['Close'], length=14)
    
    # 2. EMA (Exponential Moving Averages) - Captures the trend
    df['EMA_20'] = ta.ema(df['Close'], length=20)
    df['EMA_50'] = ta.ema(df['Close'], length=50)
    
    # 3. Price Distance from EMA (A great feature for ML)
    df['Distance_from_EMA'] = (df['Close'] - df['EMA_20']) / df['EMA_20']
    
    # Drop rows with NaN (the first 50 rows won't have EMA/RSI values)
    return df.dropna()