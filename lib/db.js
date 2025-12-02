// Database Connection Module
// This file handles the connection to the MySQL database running on localhost via XAMPP

const mysql = require('mysql2/promise');

// Database configuration for XAMPP MySQL
const dbConfig = {
  host: 'localhost',
  user: 'root', // Default XAMPP MySQL username
  password: '', // Default XAMPP MySQL password (empty by default)
  database: 'techcycle_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create a connection pool for better performance
const pool = mysql.createPool(dbConfig);

// Function to execute queries
async function query(sql, params) {
  try {
    const [results] = await pool.execute(sql, params);
    return results;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Export the query function and pool for use in API routes
module.exports = {
  query,
  pool
};
