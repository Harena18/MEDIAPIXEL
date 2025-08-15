# Customer Management Web Application

A complete customer management system built with React frontend and PHP backend API, implementing CRUD operations for customers, customizations, and orders with automatic status calculation and business logic validation.

## Features

### Core Functionality
- **Customer Management**: Add, edit, delete, and view customers with validation
- **Customization Management**: Handle different object types (Clothing, Poster, Tail, Other) with conditional fields
- **Order Management**: Track orders with automatic status calculation based on dates
- **Dashboard**: Overview of system statistics and recent orders

### Business Logic
- **Customer Requirements**: Each customer must have first name, last name, phone, and email
- **Customization Rules**: 
  - Clothing items require size field
  - Other items (Poster, Tail, Other) require length and width dimensions
- **Order Status Calculation**:
  - "In Progress": Future collection date, not completed
  - "Late": Past collection date, not completed  
  - "Completed": Marked as completed regardless of date

### Technical Features
- Responsive design (mobile and desktop)
- Real-time search and filtering
- Form validation and error handling
- Professional UI with Tailwind CSS and shadcn/ui components
- RESTful PHP API with CORS support

## Project Structure

```
customer-management-app/
├── frontend/
│   └── customer-management-frontend/    # React application
├── backend/
│   ├── api/                            # PHP API endpoints
│   ├── config/                         # Database configuration
│   ├── models/                         # PHP model classes
│   ├── .htaccess                       # URL rewriting rules
│   └── index.php                       # Main API router
├── database_schema.sql                  # MySQL schema
└── README.md
```

## Technology Stack

### Frontend
- **React 19** with modern hooks and functional components
- **Tailwind CSS** for styling with **shadcn/ui** component library
- **Responsive design** (mobile + desktop)
- **React Router** for navigation between pages
- **Vite** as the build tool

### Backend
- **PHP 8.0+** with PDO MySQL
- **MySQL 8.0+** database
- **RESTful API** design with CORS support
- **Apache** web server (via XAMPP)

## Quick Start

### Prerequisites
- **XAMPP** (Apache + MySQL)
- **Node.js 18+** and npm/pnpm
- **PHP 8.0+**

### Database Setup
1. **Start XAMPP** and ensure Apache and MySQL are running
2. **Create MySQL database**:
   ```sql
   CREATE DATABASE customer_management;
   ```
3. **Import schema**:
   ```bash
   mysql -u root -p customer_management < database_schema.sql
   ```
   Or use phpMyAdmin in XAMPP to import the SQL file

### Backend Setup
1. **Place the project** in your XAMPP htdocs folder:
   ```
   C:\xampp\htdocs\customer-management-app\
   ```
2. **Verify PHP backend** is accessible at:
   ```
   http://localhost/customer-management-app/backend/
   ```
3. **Test API endpoint**:
   ```
   http://localhost/customer-management-app/backend/api/customers
   ```

### Frontend Setup
```bash
cd frontend/customer-management-frontend
npm install
npm run dev
```
Frontend will run on http://localhost:5173

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get single customer
- `POST /api/customers` - Create customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer

### Customizations
- `GET /api/customizations` - Get all customizations
- `GET /api/customizations?customer_id={id}` - Get by customer
- `POST /api/customizations` - Create customization
- `PUT /api/customizations/{id}` - Update customization
- `DELETE /api/customizations/{id}` - Delete customization

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders?customization_id={id}` - Get by customization
- `POST /api/orders` - Create order
- `PUT /api/orders/{id}` - Update order
- `DELETE /api/orders/{id}` - Delete order
- `POST /api/update-statuses` - Update all order statuses

## Database Schema

### Customers Table
- `customer_id` (Primary Key)
- `first_name` (Required)
- `last_name` (Required)
- `phone_number` (Required)
- `email` (Required, Unique)
- `created_at`, `updated_at`

### Customizations Table
- `customization_id` (Primary Key)
- `customer_id` (Foreign Key)
- `object_type` (Enum: Clothing, Poster, Tail, Other)
- `size` (For Clothing only)
- `length`, `width` (For non-Clothing items)
- `description` (Optional)
- `created_at`, `updated_at`

### Orders Table
- `order_id` (Primary Key)
- `customization_id` (Foreign Key)
- `order_date` (Required)
- `collection_date` (Required)
- `customization_status` (Auto-calculated)
- `is_completed` (Boolean)
- `created_at`, `updated_at`

## Development

### Frontend Technologies
- React 19
- Tailwind CSS
- shadcn/ui components
- Lucide icons
- React Router
- Vite

### Backend Technologies
- PHP 8.0+
- PDO MySQL
- RESTful API design
- Apache web server

## Testing

The application has been thoroughly tested with:
- ✅ All CRUD operations working
- ✅ Automatic order status calculation
- ✅ Form validation and error handling
- ✅ Responsive design on mobile and desktop
- ✅ Cross-origin requests (CORS)
- ✅ Business logic validation

## Sample Data

The database schema includes sample data:
- 3 customers (John Doe, Jane Smith, Bob Johnson)
- 4 customizations (various object types)
- 4 orders (different statuses for testing)

## Deployment

### Local Development
Use XAMPP for local development and testing.

### Production
Deploy to any web hosting service that supports PHP and MySQL.

## Support

For questions or issues, refer to the code comments and API documentation within the source files.

