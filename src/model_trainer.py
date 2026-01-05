from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix
import joblib
from sklearn.ensemble import RandomForestClassifier

def train_and_evaluate(df):
    # 1. Define Features
    features = ['PE_Ratio', 'PB_Ratio', 'ROE', 'RSI', 'EMA_20', 'Distance_from_EMA']
    X = df[features]
    y = df['Target']
    
    # 2. Split Data (80% Train, 20% Test)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, shuffle=False)
    
    # 3. Train
    model = RandomForestClassifier(n_estimators=100)
    model.fit(X_train, y_train)
    
    # 4. Evaluate
    predictions = model.predict(X_test)
    score = accuracy_score(y_test, predictions)
    
    # 5. Save the score alongside the model
    joblib.dump(model, 'stock_model.pkl')
    return score

# When you run this, you'll get a percentage (e.g., 0.72 for 72%)