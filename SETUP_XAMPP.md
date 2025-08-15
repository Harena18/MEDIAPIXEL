# XAMPP Setup Guide for Customer Management App

This guide will help you set up the Customer Management Application using XAMPP on Windows.

## Prerequisites

1. **XAMPP** - Download from [apachefriends.org](https://www.apachefriends.org/)
2. **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)

## Step 1: Install and Start XAMPP

1. **Install XAMPP** (choose default options)
2. **Start XAMPP Control Panel**
3. **Start Apache and MySQL services**
4. **Verify both services are running** (green status)

## Step 2: Project Setup

1. **Copy the project** to XAMPP htdocs folder:
   ```
   C:\xampp\htdocs\customer-management-app\
   ```

2. **Verify the structure** looks like this:
   ```
   C:\xampp\htdocs\customer-management-app\
   ├── frontend\
   ├── backend\
   ├── database_schema.sql
   └── README.md
   ```

## Step 3: Database Setup

### Option A: Using phpMyAdmin (Recommended)

1. **Open your browser** and go to: `http://localhost/phpmyadmin`
2. **Click "New"** to create a new database
3. **Enter database name**: `customer_management`
4. **Click "Create"**
5. **Select the database** from the left sidebar
6. **Click "Import"** tab
7. **Choose file**: Select `database_schema.sql` from your project
8. **Click "Go"** to import

### Option B: Using MySQL Command Line

1. **Open Command Prompt** as Administrator
2. **Navigate to MySQL bin directory**:
   ```cmd
   cd C:\xampp\mysql\bin
   ```
3. **Connect to MySQL**:
   ```cmd
   mysql -u root -p
   ```
4. **Create database**:
   ```sql
   CREATE DATABASE customer_management;
   USE customer_management;
   ```
5. **Import schema**:
   ```cmd
   source C:\xampp\htdocs\customer-management-app\database_schema.sql;
   ```

## Step 4: Test Backend

1. **Open browser** and go to: `http://localhost/customer-management-app/backend/`
2. **You should see**: `{"message": "Customer Management API v1.0"}`
3. **Test API endpoint**: `http://localhost/customer-management-app/backend/api/customers`
4. **You should see**: JSON array of sample customers

## Step 5: Frontend Setup

1. **Open Command Prompt** or **PowerShell**
2. **Navigate to frontend directory**:
   ```cmd
   cd C:\xampp\htdocs\customer-management-app\frontend\customer-management-frontend
   ```
3. **Install dependencies**:
   ```cmd
   npm install
   ```
4. **Start development server**:
   ```cmd
   npm run dev
   ```
5. **Frontend will run on**: `http://localhost:5173`

## Step 6: Verify Everything Works

1. **Open browser** and go to: `http://localhost:5173`
2. **You should see** the Customer Management dashboard
3. **Test the features**:
   - View customers
   - Add a new customer
   - Create customizations
   - Add orders

## Troubleshooting

### Common Issues and Solutions

#### Issue 1: "Cannot connect to database"
**Solution**: 
- Check if MySQL is running in XAMPP
- Verify database name is `customer_management`
- Check database credentials in `backend/config/database.php`

#### Issue 2: "API endpoint not found"
**Solution**:
- Ensure `.htaccess` file exists in backend folder
- Check if Apache mod_rewrite is enabled
- Verify project is in correct htdocs location

#### Issue 3: "CORS error"
**Solution**:
- Check if `.htaccess` file is properly configured
- Verify PHP headers are set correctly
- Ensure frontend API URL matches backend location

#### Issue 4: "Port already in use"
**Solution**:
- Close other applications using ports 80, 3306, or 5173
- Check XAMPP port configuration
- Use different ports if needed

### Enable Apache Modules

If you encounter routing issues, ensure these Apache modules are enabled:

1. **Open XAMPP Control Panel**
2. **Click "Config"** for Apache
3. **Select "httpd.conf"**
4. **Ensure these lines are uncommented**:
   ```apache
   LoadModule rewrite_module modules/mod_rewrite.so
   LoadModule headers_module modules/mod_headers.so
   ```

### Database Connection Test

Create a test file `backend/test_db.php`:

```php
<?php
include_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

if($db) {
    echo "Database connection successful!";
} else {
    echo "Database connection failed!";
}
?>
```

Test it at: `http://localhost/customer-management-app/backend/test_db.php`

## Final Verification

After setup, you should be able to:

✅ **Access backend API**: `http://localhost/customer-management-app/backend/`  
✅ **Access frontend**: `http://localhost:5173`  
✅ **View sample data** in the dashboard  
✅ **Add/edit/delete** customers, customizations, and orders  
✅ **See automatic status calculation** for orders  

## Support

If you encounter issues:
1. Check XAMPP error logs in `C:\xampp\apache\logs\`
2. Check MySQL error logs in `C:\xampp\mysql\data\`
3. Verify all file paths and permissions
4. Ensure PHP version is 8.0 or higher 