def clean_data(df):
    # 1. Fill any missing PB or PE with the average for that stock
    df['PB_Ratio'] = df['PB_Ratio'].fillna(df['PB_Ratio'].mean())
    df['PE_Ratio'] = df['PE_Ratio'].fillna(df['PE_Ratio'].mean())
    
    # 2. Drop the last 7 rows (because they don't have a 'Target' yet)
    df = df.dropna(subset=['Target'])
    
    return df