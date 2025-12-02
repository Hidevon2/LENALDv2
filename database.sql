-- 1. Create the Database

CREATE DATABASE techcycle_db;

USE techcycle_db;



-- 2. Create the Table

-- We use DECIMAL for price to ensure currency accuracy

CREATE TABLE sales (

    id INT AUTO_INCREMENT PRIMARY KEY,

    product_name VARCHAR(255) NOT NULL,

    category ENUM('Laptop', 'Phone') NOT NULL,

    condition_grade ENUM('A', 'B', 'C') NOT NULL,

    sale_price DECIMAL(10, 2) NOT NULL,

    sale_date DATE NOT NULL

);



-- 3. Insert 20 Rows of Mock Data

-- Trend: Laptop prices are increasing slightly towards the end of the month.

-- Trend: Phones are consistent but lower value.

INSERT INTO sales (product_name, category, condition_grade, sale_price, sale_date) VALUES 

('iPhone 11', 'Phone', 'B', 300.00, '2023-10-01'),

('Dell Latitude', 'Laptop', 'C', 250.00, '2023-10-02'),

('Samsung S20', 'Phone', 'A', 350.00, '2023-10-03'),

('Lenovo ThinkPad', 'Laptop', 'B', 450.00, '2023-10-04'),

('iPhone 12', 'Phone', 'A', 400.00, '2023-10-05'),

('HP EliteBook', 'Laptop', 'A', 600.00, '2023-10-06'),

('iPhone XR', 'Phone', 'C', 200.00, '2023-10-07'),

('Dell XPS 13', 'Laptop', 'B', 700.00, '2023-10-08'),

('Pixel 6', 'Phone', 'B', 320.00, '2023-10-09'),

('MacBook Air M1', 'Laptop', 'A', 800.00, '2023-10-10'),

('iPhone 13', 'Phone', 'A', 500.00, '2023-10-11'),

('Samsung S21', 'Phone', 'B', 420.00, '2023-10-12'),

('Lenovo Carbon', 'Laptop', 'A', 850.00, '2023-10-13'),

('iPhone 11 Pro', 'Phone', 'B', 380.00, '2023-10-14'),

('HP Spectre', 'Laptop', 'A', 900.00, '2023-10-15'),

('OnePlus 9', 'Phone', 'C', 250.00, '2023-10-16'),

('Dell Latitude', 'Laptop', 'B', 500.00, '2023-10-17'),

('iPhone 14', 'Phone', 'A', 700.00, '2023-10-18'),

('MacBook Pro 13', 'Laptop', 'B', 950.00, '2023-10-19'),

('Asus ZenBook', 'Laptop', 'A', 1000.00, '2023-10-20');

