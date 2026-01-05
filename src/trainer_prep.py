import pandas as pd

def prepare_for_training(df):
    # 1. Drop columns the model shouldn't see (like Date or Ticker names)
    # We only want the numbers!
    X = df.drop(columns=['Target', 'Date', 'Ticker', 'Close']) 
    y = df['Target']
    
    # 2. Time-based split (80% Train, 20% Test)
    split_index = int(len(df) * 0.8)
    
    X_train = X.iloc[:split_index]
    X_test = X.iloc[split_index:]
    y_train = y.iloc[:split_index]
    y_test = y.iloc[split_index:]
    
    return X_train, X_test, y_train, y_test