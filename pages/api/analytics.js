// API Route: /api/analytics
// This endpoint performs three types of business analytics on the sales data:
// 1. DESCRIPTIVE ANALYTICS: Summarizes what happened (total revenue, sales counts)
// 2. PREDICTIVE ANALYTICS: Forecasts future values using Linear Regression
// 3. PRESCRIPTIVE ANALYTICS: Provides business recommendations based on data patterns

const db = require('../../lib/db');

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Fetch all sales data from the database
    const salesData = await db.query('SELECT * FROM sales ORDER BY sale_date ASC');

    // ============================================
    // 1. DESCRIPTIVE ANALYTICS
    // ============================================
    // Purpose: Summarize historical data to understand what happened
    // Calculations: Total revenue and sales count per category
    
    let totalRevenue = 0;
    let laptopRevenue = 0;
    let phoneRevenue = 0;
    let laptopCount = 0;
    let phoneCount = 0;

    salesData.forEach(sale => {
      const price = parseFloat(sale.sale_price);
      totalRevenue += price;
      
      if (sale.category === 'Laptop') {
        laptopRevenue += price;
        laptopCount++;
      } else if (sale.category === 'Phone') {
        phoneRevenue += price;
        phoneCount++;
      }
    });

    const descriptiveAnalytics = {
      totalRevenue: totalRevenue.toFixed(2),
      totalSales: salesData.length,
      laptopRevenue: laptopRevenue.toFixed(2),
      laptopCount: laptopCount,
      phoneRevenue: phoneRevenue.toFixed(2),
      phoneCount: phoneCount,
      averageSalePrice: (totalRevenue / salesData.length).toFixed(2)
    };

    // ============================================
    // 2. PREDICTIVE ANALYTICS
    // ============================================
    // Purpose: Forecast future values using Linear Regression algorithm
    // Algorithm: Simple Linear Regression (y = mx + b)
    // We predict the next sale price based on the trend of sale prices over time
    
    // Prepare data for regression: x = sale number (1, 2, 3...), y = sale_price
    const regressionData = salesData.map((sale, index) => ({
      x: index + 1, // Sequential sale number
      y: parseFloat(sale.sale_price)
    }));

    // Calculate Linear Regression: y = mx + b
    // m (slope) = (n*Σxy - Σx*Σy) / (n*Σx² - (Σx)²)
    // b (intercept) = (Σy - m*Σx) / n
    
    const n = regressionData.length;
    const sumX = regressionData.reduce((sum, point) => sum + point.x, 0);
    const sumY = regressionData.reduce((sum, point) => sum + point.y, 0);
    const sumXY = regressionData.reduce((sum, point) => sum + (point.x * point.y), 0);
    const sumX2 = regressionData.reduce((sum, point) => sum + (point.x * point.x), 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Predict the next sale (n+1)
    const nextSaleNumber = n + 1;
    const predictedNextSale = slope * nextSaleNumber + intercept;

    const predictiveAnalytics = {
      nextPredictedSale: predictedNextSale.toFixed(2),
      regressionSlope: slope.toFixed(4),
      regressionIntercept: intercept.toFixed(2),
      explanation: `Based on ${n} historical sales, the next sale is predicted to be ₱${predictedNextSale.toFixed(2)}`
    };

    // ============================================
    // 3. PRESCRIPTIVE ANALYTICS
    // ============================================
    // Purpose: Provide actionable business recommendations based on data analysis
    // Logic: Analyzes patterns and suggests what actions to take
    
    let recommendations = [];
    
    // Recommendation 1: Category Performance
    if (laptopRevenue > phoneRevenue) {
      recommendations.push({
        type: 'Category Performance',
        message: 'Stock more Laptops - Laptops generate higher revenue (₱' + laptopRevenue.toFixed(2) + ' vs ₱' + phoneRevenue.toFixed(2) + ')',
        priority: 'High'
      });
    } else if (phoneRevenue > laptopRevenue) {
      recommendations.push({
        type: 'Category Performance',
        message: 'Stock more Phones - Phones generate higher revenue (₱' + phoneRevenue.toFixed(2) + ' vs ₱' + laptopRevenue.toFixed(2) + ')',
        priority: 'High'
      });
    } else {
      recommendations.push({
        type: 'Category Performance',
        message: 'Maintain balanced inventory - Both categories generate similar revenue',
        priority: 'Medium'
      });
    }

    // Recommendation 2: Sales Volume Analysis
    if (laptopCount > phoneCount) {
      recommendations.push({
        type: 'Sales Volume',
        message: 'Laptops have higher sales volume (' + laptopCount + ' vs ' + phoneCount + '). Consider expanding laptop inventory.',
        priority: 'Medium'
      });
    } else if (phoneCount > laptopCount) {
      recommendations.push({
        type: 'Sales Volume',
        message: 'Phones have higher sales volume (' + phoneCount + ' vs ' + laptopCount + '). Consider expanding phone inventory.',
        priority: 'Medium'
      });
    }

    // Recommendation 3: Price Trend Analysis
    const recentSales = salesData.slice(-5).map(s => parseFloat(s.sale_price));
    const earlierSales = salesData.slice(0, 5).map(s => parseFloat(s.sale_price));
    const recentAvg = recentSales.reduce((a, b) => a + b, 0) / recentSales.length;
    const earlierAvg = earlierSales.reduce((a, b) => a + b, 0) / earlierSales.length;
    
    if (recentAvg > earlierAvg * 1.1) {
      recommendations.push({
        type: 'Price Trend',
        message: 'Prices are rising (recent average: ₱' + recentAvg.toFixed(2) + ' vs earlier: ₱' + earlierAvg.toFixed(2) + '). Consider adjusting pricing strategy.',
        priority: 'High'
      });
    } else if (recentAvg < earlierAvg * 0.9) {
      recommendations.push({
        type: 'Price Trend',
        message: 'Prices are declining. Review inventory quality and market demand.',
        priority: 'High'
      });
    }

    // Recommendation 4: Condition Grade Analysis
    const conditionAnalysis = salesData.reduce((acc, sale) => {
      if (!acc[sale.condition_grade]) {
        acc[sale.condition_grade] = { count: 0, revenue: 0 };
      }
      acc[sale.condition_grade].count++;
      acc[sale.condition_grade].revenue += parseFloat(sale.sale_price);
      return acc;
    }, {});

    const bestCondition = Object.keys(conditionAnalysis).reduce((a, b) => 
      conditionAnalysis[a].revenue > conditionAnalysis[b].revenue ? a : b
    );

    recommendations.push({
      type: 'Product Quality',
      message: `Grade ${bestCondition} products generate the most revenue. Focus on sourcing higher-grade items.`,
      priority: 'Medium'
    });

    const prescriptiveAnalytics = {
      recommendations: recommendations,
      primaryRecommendation: recommendations[0].message
    };

    // Return all analytics results
    return res.status(200).json({
      success: true,
      descriptive: descriptiveAnalytics,
      predictive: predictiveAnalytics,
      prescriptive: prescriptiveAnalytics,
      rawData: salesData // Include raw data for chart rendering
    });

  } catch (error) {
    console.error('Analytics API error:', error);
    return res.status(500).json({ 
      error: 'Failed to fetch analytics data',
      message: error.message 
    });
  }
}
