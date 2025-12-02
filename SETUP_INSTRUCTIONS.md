# TechCycle Business Analytics Dashboard - Setup Instructions

## Prerequisites
1. XAMPP installed and running
2. Node.js installed
3. MySQL service running in XAMPP

## Step 1: Database Setup

1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Go to the SQL tab
3. Copy and paste the entire contents of `database.sql`
4. Click "Go" to execute
5. Verify the database `techcycle_db` is created with 20 rows in the `sales` table

## Step 2: Configure Database Connection

If your XAMPP MySQL has a different password, edit `lib/db.js`:
- Change `password: ''` to your MySQL password if needed
- Default XAMPP MySQL credentials: user: `root`, password: `` (empty)

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Run the Application

```bash
npm run dev
```

The dashboard will be available at: http://localhost:3000

## Project Structure

```
my-app/
├── database.sql              # SQL schema and data
├── lib/
│   └── db.js                # MySQL database connection
├── pages/
│   ├── _app.js              # Chart.js registration
│   ├── index.js             # Main dashboard page
│   └── api/
│       └── analytics.js     # API route with 3 analytics types
└── styles/
    └── globals.css          # Dashboard styling
```

## Analytics Breakdown

### 1. Descriptive Analytics (`pages/api/analytics.js` lines 25-50)
- **Location**: API route, Descriptive Analytics section
- **What it does**: Calculates total revenue, sales counts per category, average sale price
- **Presentation**: Displayed in the "Descriptive Analytics" section of the dashboard

### 2. Predictive Analytics (`pages/api/analytics.js` lines 52-85)
- **Location**: API route, Predictive Analytics section
- **What it does**: Implements Linear Regression (y = mx + b) to forecast the next sale price
- **Algorithm**: 
  - Slope (m) = (n*Σxy - Σx*Σy) / (n*Σx² - (Σx)²)
  - Intercept (b) = (Σy - m*Σx) / n
  - Prediction = m * (n+1) + b
- **Presentation**: Displayed in the "Predictive Analytics" section showing the predicted next sale amount

### 3. Prescriptive Analytics (`pages/api/analytics.js` lines 87-150)
- **Location**: API route, Prescriptive Analytics section
- **What it does**: Analyzes data patterns and provides business recommendations using if/else logic
- **Recommendations include**:
  - Category performance (which category generates more revenue)
  - Sales volume analysis
  - Price trend analysis
  - Product quality/condition grade analysis
- **Presentation**: Displayed in a highlighted box in the "Prescriptive Analytics" section

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running in XAMPP
- Check database credentials in `lib/db.js`
- Verify database `techcycle_db` exists

### Chart Not Displaying
- Ensure Chart.js dependencies are installed: `npm install chart.js react-chartjs-2`
- Check browser console for errors

### API Route Not Working
- Check that `pages/api/analytics.js` exists
- Verify Next.js dev server is running
- Check terminal for error messages

