from src.data_fetcher import fetch_stock_data
from src.merger import merge_factors
from src.features import add_technical_indicators
from src.labeler import add_labels

tickers = ["RELIANCE", "TCS", "INFY", "HDFCBANK"]

for t in tickers:
    # Phase 1: Fetch & Merge
    prices, fundamentals = fetch_stock_data(t)
    df = merge_factors(prices, fundamentals)
    
    # Phase 2: Features & Labels
    df = add_technical_indicators(df)
    df = add_labels(df)
    
    # Save the final CSV for the ML model
    df.to_csv(f"data/processed/{t}_training_data.csv", index=False)

print("Phase 2 Complete: Features calculated and Target labels created.")