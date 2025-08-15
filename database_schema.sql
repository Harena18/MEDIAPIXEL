-- Customer Management Application Database Schema

CREATE DATABASE IF NOT EXISTS customer_management;
USE customer_management;

-- Customers table
CREATE TABLE customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Customizations table
CREATE TABLE customizations (
    customization_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    object_type ENUM('Clothing', 'Poster', 'Tail', 'Other') NOT NULL,
    size VARCHAR(10) NULL, -- Only for Clothing
    length DECIMAL(10,2) NULL, -- For Poster, Tail, Other (dimensions)
    width DECIMAL(10,2) NULL, -- For Poster, Tail, Other (dimensions)
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
);

-- Orders table
CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customization_id INT NOT NULL,
    order_date DATE NOT NULL,
    collection_date DATE NOT NULL,
    customization_status ENUM('In Progress', 'Late', 'Completed') NOT NULL DEFAULT 'In Progress',
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customization_id) REFERENCES customizations(customization_id) ON DELETE CASCADE
);

-- Insert sample data for testing
INSERT INTO customers (first_name, last_name, phone_number, email) VALUES
('John', 'Doe', '+1234567890', 'john.doe@email.com'),
('Jane', 'Smith', '+1987654321', 'jane.smith@email.com'),
('Bob', 'Johnson', '+1122334455', 'bob.johnson@email.com');

INSERT INTO customizations (customer_id, object_type, size, length, width, description) VALUES
(1, 'Clothing', 'L', NULL, NULL, 'Custom t-shirt with logo'),
(1, 'Poster', NULL, 60.00, 40.00, 'Marketing poster for event'),
(2, 'Tail', NULL, 150.00, 30.00, 'Custom banner for store'),
(3, 'Other', NULL, 25.00, 25.00, 'Custom sticker pack');

INSERT INTO orders (customization_id, order_date, collection_date, is_completed) VALUES
(1, '2024-01-15', '2024-01-25', FALSE),
(2, '2024-01-20', '2024-01-30', TRUE),
(3, '2024-02-01', '2024-02-10', FALSE),
(4, '2024-02-05', '2024-02-15', FALSE);

