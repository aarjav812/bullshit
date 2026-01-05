def add_labels(df):
    # Look at the 'Close' price 7 days in the future
    df['Future_Price'] = df['Close'].shift(-7)
    
    # Create the Signal: 1 if price goes up by more than 2%, else 0
    # (In an ideathon, keeping it binary Buy/Sell is easier than 3 classes)
    df['Target'] = (df['Future_Price'] > df['Close'] * 1.02).astype(int)
    
    return df.drop(columns=['Future_Price'])