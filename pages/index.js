// TechCycle Business Analytics Dashboard
// Main page displaying Descriptive, Predictive, and Prescriptive Analytics

import { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';

export default function Dashboard() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch analytics data from API
  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const response = await fetch('/api/analytics');
        if (!response.ok) {
          throw new Error('Failed to fetch analytics data');
        }
        const data = await response.json();
        setAnalyticsData(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }
    fetchAnalytics();
  }, []);

  // Prepare chart data for sales trends over time
  const prepareChartData = () => {
    if (!analyticsData || !analyticsData.rawData) return null;

    const sales = analyticsData.rawData;
    const dates = sales.map(sale => new Date(sale.sale_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    const prices = sales.map(sale => parseFloat(sale.sale_price));
    const laptopPrices = sales
      .filter(sale => sale.category === 'Laptop')
      .map(sale => ({ date: new Date(sale.sale_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), price: parseFloat(sale.sale_price) }));
    const phonePrices = sales
      .filter(sale => sale.category === 'Phone')
      .map(sale => ({ date: new Date(sale.sale_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), price: parseFloat(sale.sale_price) }));

    return {
      labels: dates,
      datasets: [
        {
          label: 'All Sales',
          data: prices,
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          tension: 0.4,
        },
        {
          label: 'Laptops',
          data: sales.map(sale => sale.category === 'Laptop' ? parseFloat(sale.sale_price) : null),
          borderColor: 'rgb(255, 99, 132)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          tension: 0.4,
        },
        {
          label: 'Phones',
          data: sales.map(sale => sale.category === 'Phone' ? parseFloat(sale.sale_price) : null),
          borderColor: 'rgb(54, 162, 235)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          tension: 0.4,
        }
      ]
    };
  };

  const chartData = prepareChartData();

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Sales Trends Over Time',
        font: {
          size: 18,
          weight: 'bold'
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.dataset.label + ': ₱' + context.parsed.y.toFixed(2);
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '₱' + value.toFixed(0);
          }
        }
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Analytics Dashboard...</h2>
        <p>Fetching data from database...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <h2>Error Loading Dashboard</h2>
          <p>{error}</p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
            Please ensure:
            <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
              <li>XAMPP MySQL is running</li>
              <li>The database 'techcycle_db' exists and has data</li>
              <li>The database credentials in lib/db.js are correct</li>
            </ul>
          </p>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return <div className="loading">No data available</div>;
  }

  const { descriptive, predictive, prescriptive, rawData } = analyticsData;

  return (
    <div className="container">
      <header style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#2d3748', marginBottom: '10px' }}>
          TechCycle Business Analytics Dashboard
        </h1>
        <p style={{ color: '#718096', fontSize: '1.1rem' }}>
          Second-Hand Laptops & Cellphones Sales Analysis
        </p>
      </header>

      {/* ============================================
          DESCRIPTIVE ANALYTICS SECTION
          ============================================ */}
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.75rem', color: '#2d3748', marginBottom: '20px', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
          1. Descriptive Analytics
        </h2>
        <p style={{ color: '#718096', marginBottom: '20px', fontStyle: 'italic' }}>
          <strong>Purpose:</strong> Summarizes historical data to understand what happened in the business.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '20px' }}>
          <div className="card">
            <div className="stat-label">Total Revenue</div>
            <div className="stat-value">₱{descriptive.totalRevenue}</div>
          </div>
          
          <div className="card">
            <div className="stat-label">Total Sales</div>
            <div className="stat-value">{descriptive.totalSales}</div>
          </div>
          
          <div className="card">
            <div className="stat-label">Average Sale Price</div>
            <div className="stat-value">₱{descriptive.averageSalePrice}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div className="card">
            <div className="card-title">Laptop Sales</div>
            <div className="stat-value" style={{ color: '#e53e3e' }}>₱{descriptive.laptopRevenue}</div>
            <div className="stat-label">{descriptive.laptopCount} units sold</div>
          </div>
          
          <div className="card">
            <div className="card-title">Phone Sales</div>
            <div className="stat-value" style={{ color: '#3182ce' }}>₱{descriptive.phoneRevenue}</div>
            <div className="stat-label">{descriptive.phoneCount} units sold</div>
          </div>
        </div>
      </section>

      {/* ============================================
          PREDICTIVE ANALYTICS SECTION
          ============================================ */}
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.75rem', color: '#2d3748', marginBottom: '20px', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
          2. Predictive Analytics
        </h2>
        <p style={{ color: '#718096', marginBottom: '20px', fontStyle: 'italic' }}>
          <strong>Purpose:</strong> Forecasts future values using Linear Regression algorithm (y = mx + b).
        </p>
        
        <div className="card">
          <div className="card-title">Next Sale Forecast</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '15px' }}>
            <div className="stat-value" style={{ color: '#38a169' }}>
              ₱{predictive.nextPredictedSale}
            </div>
            <div className="stat-label">Predicted Price</div>
          </div>
          <p style={{ color: '#4a5568', marginBottom: '10px' }}>{predictive.explanation}</p>
          <div style={{ fontSize: '0.85rem', color: '#718096', marginTop: '15px' }}>
            <strong>Regression Details:</strong><br />
            Slope (m): {predictive.regressionSlope}<br />
            Intercept (b): {predictive.regressionIntercept}
          </div>
        </div>
      </section>

      {/* ============================================
          PRESCRIPTIVE ANALYTICS SECTION
          ============================================ */}
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.75rem', color: '#2d3748', marginBottom: '20px', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
          3. Prescriptive Analytics
        </h2>
        <p style={{ color: '#718096', marginBottom: '20px', fontStyle: 'italic' }}>
          <strong>Purpose:</strong> Provides actionable business recommendations based on data analysis.
        </p>
        
        <div className="highlight-box">
          <h3>Primary Recommendation</h3>
          <p style={{ fontSize: '1.1rem', marginBottom: '15px' }}>{prescriptive.primaryRecommendation}</p>
        </div>

        <div className="card">
          <div className="card-title">All Recommendations</div>
          {prescriptive.recommendations.map((rec, index) => (
            <div key={index} style={{ 
              padding: '15px', 
              marginBottom: '10px', 
              backgroundColor: rec.priority === 'High' ? '#fed7d7' : '#feebc8',
              borderRadius: '6px',
              borderLeft: `4px solid ${rec.priority === 'High' ? '#e53e3e' : '#dd6b20'}`
            }}>
              <div style={{ fontWeight: '600', marginBottom: '5px' }}>
                {rec.type} ({rec.priority} Priority)
              </div>
              <div>{rec.message}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================
          SALES TREND CHART
          ============================================ */}
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.75rem', color: '#2d3748', marginBottom: '20px', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
          Sales Trends Visualization
        </h2>
        <div className="card">
          {chartData && (
            <Line data={chartData} options={chartOptions} />
          )}
        </div>
      </section>

      {/* ============================================
          RAW DATA TABLE
          ============================================ */}
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '1.75rem', color: '#2d3748', marginBottom: '20px', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
          Sales Data Table (20 Records)
        </h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Condition</th>
                <th>Sale Price</th>
                <th>Sale Date</th>
              </tr>
            </thead>
            <tbody>
              {rawData.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.id}</td>
                  <td>{sale.product_name}</td>
                  <td>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: sale.category === 'Laptop' ? '#fed7d7' : '#bee3f8',
                      color: sale.category === 'Laptop' ? '#c53030' : '#2c5282',
                      fontWeight: '500'
                    }}>
                      {sale.category}
                    </span>
                  </td>
                  <td>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: sale.condition_grade === 'A' ? '#c6f6d5' : sale.condition_grade === 'B' ? '#feebc8' : '#fed7d7',
                      color: sale.condition_grade === 'A' ? '#22543d' : sale.condition_grade === 'B' ? '#7c2d12' : '#742a2a',
                      fontWeight: '600'
                    }}>
                      Grade {sale.condition_grade}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600', color: '#2d3748' }}>₱{parseFloat(sale.sale_price).toFixed(2)}</td>
                  <td>{new Date(sale.sale_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: '30px 0', color: '#718096', borderTop: '1px solid #e2e8f0', marginTop: '40px' }}>
        <p>TechCycle Business Analytics Dashboard | Application of Business Analytics Project</p>
      </footer>
    </div>
  );
}
