import sqlite3

DB_NAME = "unified_marketing_analytics.db"

def init_db():
    """ Initialize SQLite database and create the marketing_data table if it doesn't exist. """
    conn = sqlite3.connect(DB_NAME, timeout=30)
    conn.execute("PRAGMA journal_mode=WAL;")
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS marketing_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            platform TEXT,
            campaign TEXT,
            impressions INTEGER,
            clicks INTEGER,
            conversions INTEGER,
            cost REAL,
            revenue REAL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # NEW: Table for unique customers
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS customers (
            customer_id INTEGER PRIMARY KEY AUTOINCREMENT,
            join_date DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # NEW: Table for individual customer events (clicks, impressions, purchases)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS events (
            event_id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER,
            platform TEXT,
            event_type TEXT, -- 'click' or 'purchase'
            value REAL DEFAULT 0,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
        )
    ''')
    conn.commit()
    conn.close()
    print("Database initialized successfully.")

if __name__ == "__main__":
    init_db()
