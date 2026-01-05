import pandas as pd

def merge_factors(prices_df, fundamental_dict):
    # Add fundamental values as new columns to the price dataframe
    for key, value in fundamental_dict.items():
        prices_df[key] = value
    
    # Reset index to make 'Date' a column instead of an index
    merged_df = prices_df.reset_index()
    
    return merged_df