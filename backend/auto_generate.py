import sqlite3
import random
import time
from datetime import datetime
from database import DB_NAME, init_db

PLATFORMS = ["Google", "YouTube", "Facebook", "Instagram", "Twitter"]

def generate_row():
    """ Generate a single row of realistic marketing data. """
    platform = random.choice(PLATFORMS)
    campaign = f"Campaign_{random.randint(1, 100)}"
    impressions = random.randint(2000, 15000)
    clicks = random.randint(100, 800)
    conversions = random.randint(10, 80)
    cost = random.uniform(200.0, 1500.0)
    revenue = conversions * random.uniform(30.0, 120.0)
    
    return (platform, campaign, impressions, clicks, conversions, cost, revenue)

def generate_customer_journey():
    """ Simulate a single customer journey across multiple platforms. """
    conn = sqlite3.connect(DB_NAME, timeout=30)
    cursor = conn.cursor()
    
    # 1. Create a "Customer" if needed (or pick an existing one)
    cursor.execute("INSERT INTO customers DEFAULT VALUES")
    cust_id = cursor.lastrowid
    
    # 2. Simulate 1-4 "Clicks" across different platforms
    num_clicks = random.randint(1, 4)
    touchpoints = []
    
    for _ in range(num_clicks):
        platform = random.choice(PLATFORMS)
        cursor.execute('''
            INSERT INTO events (customer_id, platform, event_type)
            VALUES (?, ?, ?)
        ''', (cust_id, platform, 'click'))
        touchpoints.append(platform)
        
    # 3. 30% chance of a "Purchase"
    if random.random() < 0.3:
        # The purchase happens on the last platform they clicked
        platform = touchpoints[-1]
        revenue = random.uniform(50.0, 500.0)
        cursor.execute('''
            INSERT INTO events (customer_id, platform, event_type, value)
            VALUES (?, ?, ?, ?)
        ''', (cust_id, platform, 'purchase', revenue))
        
    conn.commit()
    conn.close()

def insert_marketing_aggregate(rows):
    """ (Legacy) Insert aggregate data for the budget optimizer. """
    conn = sqlite3.connect(DB_NAME, timeout=30)
    cursor = conn.cursor()
    cursor.executemany('''
        INSERT INTO marketing_data (platform, campaign, impressions, clicks, conversions, cost, revenue)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ''', rows)
    conn.commit()
    conn.close()

def run_generator():
    """ Run continuously and generate both aggregate and event-level data. """
    print("Starting continuous data generation engine (v2 - Multi-Touch enabled)...")
    init_db()
    
    while True:
        # Generate aggregate data (legacy support for budget engine)
        agg_rows = [generate_row() for _ in range(10)]
        insert_marketing_aggregate(agg_rows)
        
        # Generate 5 new customer journeys (multi-touch events)
        for _ in range(5):
            generate_customer_journey()
            
        print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Generated 10 agg rows + 5 customer journeys.")
        time.sleep(5)

if __name__ == "__main__":
    run_generator()
