# Unified Marketing Analytics Platform

A comprehensive analytics solution designed to ingest, process, and analyze marketing data. This platform provides actionable insights through AI-driven recommendations, multi-touch attribution modeling, customer segmentation, and predictive Customer Lifetime Value (CLV). It features a Python/FastAPI backend, a React/Tailwind CSS frontend, and PowerBI integrations.

## Features

- **Real-Time Data Summaries**: View high-level metrics including total clicks, impressions, revenue, and average ROI across platforms.
- **AI-Powered Budget Recommendations**: Machine learning models (Linear Regression) analyze historical marginal ROI to suggest optimal budget allocation for better efficiency, estimating ROI lift and CAC reduction.
- **Multi-Touch Attribution**: Understand the customer journey with First-Touch, Last-Touch, and Linear attribution models.
- **RFM Customer Segmentation**: Automatically categorize customers into segments like "Champions", "Loyal Customers", or "At Risk" based on Recency, Frequency, and Monetary value.
- **Predictive CLV**: Project the 12-month future value of customers to identify top prospects and proactively manage churn risk.
- **PowerBI Dashboards**: Pre-built `.pbix` file for advanced reporting and business intelligence visualization.

## Tech Stack

### Backend
- **Framework**: FastAPI (Python)
- **Data Processing**: pandas, numpy
- **Machine Learning**: scikit-learn
- **Database**: SQLite3

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Requests**: Axios

## Project Structure

```
Unified_Marketing_Analytics/
├── backend/                  # FastAPI backend
│   ├── api.py                # Main API endpoints and logic
│   ├── database.py           # Database connection and initialization
│   ├── auto_generate.py      # Mock data generation scripts
│   └── requirements.txt      # Python dependencies
├── frontend/                 # React frontend
│   ├── src/                  # UI Components, App layouts
│   ├── package.json          # Node dependencies
│   └── tailwind.config.js    # Styling configuration
└── PowerBi/                  # PowerBI visualizations
    └── MCP.pbix              
```

## Setup & Installation

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the API server:
   ```bash
   uvicorn api:app --reload
   ```
   The backend will be available at `http://127.0.0.1:8000`.

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.

## Usage

- **Web Dashboard**: Access the React frontend to view predictive charts, attribution insights, and interact with the AI recommendation engine.
- **API Documentation**: Access the auto-generated Swagger UI for the backend at `http://127.0.0.1:8000/docs` to test endpoints.
- **PowerBI**: Open `PowerBi/MCP.pbix` with PowerBI Desktop to view the pre-configured dashboards.

## License

This project is licensed under the MIT License.
