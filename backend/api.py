from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from database import DB_NAME, init_db

app = FastAPI()

# Allow CORS so our React frontend can consume the API without issues
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    """ Connect to SQLite database. """
    conn = sqlite3.connect(DB_NAME, timeout=30)
    conn.row_factory = sqlite3.Row  # enable dictionary-like access
    return conn

@app.on_event("startup")
def startup_event():
    """ Ensure DB exists when the API starts. """
    init_db()

@app.get("/data")
def get_recent_data():
    """ Returns latest 100 records from the marketing_data table. """
    conn = get_db_connection()
    df = pd.read_sql_query("SELECT * FROM marketing_data ORDER BY timestamp DESC LIMIT 100", conn)
    conn.close()
    
    # Calculate derived metrics before returning
    if not df.empty:
        df["ctr"] = (df["clicks"] / df["impressions"]).fillna(0)
        df["cpc"] = (df["cost"] / df["clicks"]).fillna(0)
        df["roi"] = ((df["revenue"] - df["cost"]) / df["cost"]).fillna(0)
    
    return df.to_dict(orient="records")

@app.get("/summary")
def get_summary():
    """ Calculates overall total clicks, absolute revenue, impressions, and average ROI. """
    conn = get_db_connection()
    df = pd.read_sql_query("SELECT * FROM marketing_data", conn)
    conn.close()

    if df.empty:
        return {"total_clicks": 0, "total_impressions": 0, "total_revenue": 0, "average_roi": 0}

    total_clicks = int(df["clicks"].sum())
    total_impressions = int(df["impressions"].sum())
    total_revenue = float(df["revenue"].sum())
    total_cost = float(df["cost"].sum())
    
    average_roi = ((total_revenue - total_cost) / total_cost) if total_cost > 0 else 0

    return {
        "total_clicks": total_clicks,
        "total_impressions": total_impressions,
        "total_revenue": total_revenue,
        "average_roi": average_roi,
    }

@app.get("/platforms")
def get_platform_data():
    """ Group data by platform and sum clicks and revenue. """
    conn = get_db_connection()
    df = pd.read_sql_query("SELECT platform, clicks, revenue FROM marketing_data", conn)
    conn.close()

    if df.empty:
        return []

    grouped = df.groupby("platform")[["clicks", "revenue"]].sum().reset_index()
    return grouped.to_dict(orient="records")

@app.get("/ai-recommendations")
def get_ai_recommendations():
    """ Use Machine Learning to recommend budget allocation based on the LATEST historical efficiency. """
    conn = get_db_connection()
    # Fetch only the latest 500 records to keep the model responsive to recent trends
    df = pd.read_sql_query("SELECT platform, cost, revenue FROM marketing_data ORDER BY timestamp DESC LIMIT 500", conn)
    conn.close()

    if df.empty:
        return {"recommendations": []}

    platforms = df["platform"].unique()
    scores = {}
    
    print(f"--- AI ENGINE PULSE: Analyzing latest {len(df)} data points across {len(platforms)} platforms ---")
    
    for platform in platforms:
        plat_df = df[df["platform"] == platform]
        if len(plat_df) > 1:
            # Predict revenue based on cost invested
            X = plat_df["cost"].values.reshape(-1, 1)
            y = plat_df["revenue"].values
            model = LinearRegression()
            model.fit(X, y)
            # The coefficient represents revenue generated per $1 of cost (Marginal ROI)
            eff_score = model.coef_[0]
        else:
            eff_score = 0
            
        scores[platform] = max(0.05, float(eff_score))
        
    # Calculate Projections (ROI Lift & CAC Reduction)
    total_score = sum(scores.values())
    best_eff = max(scores.values()) if scores and any(scores.values()) else 0
    avg_eff = total_score / len(scores) if scores else 0
    
    # ROI Lift is the % increase from average to best efficiency
    roi_lift = ((best_eff - avg_eff) / avg_eff * 100) if avg_eff > 0 else 0
    # CAC Reduction is inversely proportional to efficiency increase
    cac_reduction = (1 - (avg_eff / best_eff)) * 100 if best_eff > 0 else 0

    recommendations = []
    for platform in platforms:
        if total_score > 0:
            percentage = round((scores[platform] / total_score) * 100, 2)
        else:
            percentage = round(100 / len(platforms), 2)
            
        recommendations.append({
            "platform": platform,
            "suggested_budget_percentage": percentage,
            "efficiency_score": round(scores[platform], 4)
        })
        
    recommendations.sort(key=lambda x: x["suggested_budget_percentage"], reverse=True)
    
    return {
        "recommendations": recommendations,
        "projections": {
            "roi_lift": round(roi_lift, 1),
            "cac_reduction": round(cac_reduction, 1)
        }
    }

@app.get("/attribution")
def get_multi_touch_attribution():
    """ Calculate attribution credits using First-Touch, Last-Touch, and Linear models. """
    conn = get_db_connection()
    # Fetch recent events joined with customer data to maintain performance
    df = pd.read_sql_query("""
        SELECT * FROM (
            SELECT * FROM events ORDER BY timestamp DESC LIMIT 5000
        ) ORDER BY customer_id, timestamp ASC
    """, conn)
    conn.close()

    if df.empty:
        return {"first_touch": {}, "last_touch": {}, "linear": {}}

    # Models containers
    first_touch = {}
    last_touch = {}
    linear = {}

    # Group by customer to analyze journeys
    for cust_id, group in df.groupby("customer_id"):
        # Check if journey has a purchase
        purchases = group[group["event_type"] == "purchase"]
        if not purchases.empty:
            # We take the first purchase in this journey context
            purchase_event = purchases.iloc[0]
            revenue = purchase_event["value"]
            
            # Clicks that happened BEFORE this purchase
            clicks = group[(group["event_type"] == "click") & (group["event_id"] < purchase_event["event_id"])]
            
            if clicks.empty:
                continue
                
            platforms = clicks["platform"].tolist()
            
            # 1. First-Touch (Full credit to the first platform)
            ft_plat = platforms[0]
            first_touch[ft_plat] = first_touch.get(ft_plat, 0) + revenue
            
            # 2. Last-Touch (Full credit to the last platform before purchase)
            lt_plat = platforms[-1]
            last_touch[lt_plat] = last_touch.get(lt_plat, 0) + revenue
            
            # 3. Linear (Equal credit to all platforms in the path)
            credit_per_plat = revenue / len(platforms)
            for plat in platforms:
                linear[plat] = linear.get(plat, 0) + credit_per_plat

    return {
        "first_touch": {k: round(float(v), 2) for k, v in first_touch.items()},
        "last_touch": {k: round(float(v), 2) for k, v in last_touch.items()},
        "linear": {k: round(float(v), 2) for k, v in linear.items()}
    }

@app.get("/rfm-segments")
def get_rfm_segments():
    """ Categorize customers using Recency, Frequency, and Monetary scoring. """
    conn = get_db_connection()
    # Fetch all purchase events
    df = pd.read_sql_query("SELECT customer_id, value, timestamp FROM events WHERE event_type = 'purchase'", conn)
    conn.close()

    if df.empty:
        return {"segments": []}

    # Convert timestamp to datetime
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    current_date = df['timestamp'].max()

    # Calculate RFM metrics per customer
    rfm = df.groupby('customer_id').agg({
        'timestamp': lambda x: (current_date - x.max()).days, # Recency
        'customer_id': 'count', # Frequency
        'value': 'sum' # Monetary
    }).rename(columns={'timestamp': 'recency', 'customer_id': 'frequency', 'value': 'monetary'})

    # Simple segmentation logic (using quantiles or fixed thresholds)
    # Here we'll use a simplified version for simulation purposes
    def assign_segment(row):
        if row['recency'] <= 5 and row['frequency'] >= 3:
            return "Champions"
        if row['frequency'] >= 2:
            return "Loyal Customers"
        if row['recency'] > 15:
            return "At Risk"
        return "Recent Customers"

    rfm['segment'] = rfm.apply(assign_segment, axis=1)
    
    # Count customers per segment
    segment_counts = rfm['segment'].value_counts().reset_index()
    return {"segments": segment_counts.to_dict(orient="records")}

@app.get("/predictive-clv")
def get_predictive_clv():
    """ Predict future revenue per customer based on historical spend and frequency. """
    conn = get_db_connection()
    df = pd.read_sql_query("SELECT customer_id, platform, value, timestamp FROM events WHERE event_type = 'purchase' ORDER BY timestamp DESC LIMIT 5000", conn)
    conn.close()

    if df.empty:
        return {"total_clv_projection": 0, "top_future_customers": []}

    df['timestamp'] = pd.to_datetime(df['timestamp'])
    current_date = df['timestamp'].max()

    # Aggregate metrics
    customer_stats = df.groupby('customer_id').agg({
        'timestamp': [lambda x: (current_date - x.max()).days, lambda x: (x.max() - x.min()).days],
        'value': ['sum', 'mean', 'count']
    })
    
    customer_stats.columns = ['recency', 'tenure', 'total_spend', 'avg_spend', 'purchase_count']
    
    # Simple CLV Prediction Logic
    # 1. Calculate purchase frequency (purchases per day of tenure, min 1 day)
    customer_stats['freq'] = customer_stats['purchase_count'] / customer_stats['tenure'].apply(lambda x: max(x, 1))
    
    # 2. Predicted 12-month value = avg_spend * freq * 365
    # 3. Apply a decay factor based on recency ( churn risk)
    customer_stats['churn_risk'] = customer_stats['recency'].apply(lambda x: min(x / 30, 0.9)) # risks grows after 30 days
    customer_stats['predicted_12m_value'] = (customer_stats['avg_spend'] * customer_stats['freq'] * 365) * (1 - customer_stats['churn_risk'])
    
    total_projected = float(customer_stats['predicted_12m_value'].sum())
    
    # Get top 5 predicted future high-value customers
    top_customers = customer_stats.sort_values('predicted_12m_value', ascending=False).head(5)
    top_customers_list = []
    for cid, row in top_customers.iterrows():
        top_customers_list.append({
            "customer_id": int(cid),
            "current_spend": float(row['total_spend']),
            "predicted_clv": round(float(row['predicted_12m_value']), 2),
            "churn_risk": round(float(row['churn_risk']) * 100, 1)
        })

    # Calculate average CLV per platform
    # 1. Join events with our predicted scores
    clv_map = customer_stats['predicted_12m_value'].to_dict()
    df['predicted_clv'] = df['customer_id'].map(clv_map)
    platform_clv = df.groupby('platform')['predicted_clv'].mean().to_dict()

    return {
        "total_clv_projection": round(float(total_projected), 2),
        "top_future_customers": top_customers_list,
        "platform_clv": {k: round(float(v), 2) for k, v in platform_clv.items()}
    }



