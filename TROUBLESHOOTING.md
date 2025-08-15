# Troubleshooting Guide - Customer Management App

This guide will help you fix common issues when setting up the app on different computers.

## Quick Fix Checklist

### 1. Prerequisites Check
- [ ] XAMPP installed and running (Apache + MySQL)
- [ ] Node.js 18+ installed
- [ ] Project copied to `C:\xampp\htdocs\customer-management-app\`

### 2. Database Setup
- [ ] Database `customer_management` created
- [ ] `database_schema.sql` imported
- [ ] Database connection test successful

### 3. Backend Test
- [ ] `http://localhost/customer-management-app/backend/` shows API welcome
- [ ] `http://localhost/customer-management-app/backend/test` shows database status
- [ ] No PHP errors in browser console

### 4. Frontend Test
- [ ] `npm install` completed successfully
- [ ] `npm run dev` starts without errors
- [ ] Frontend loads at `http://localhost:5173`

## Common Issues and Solutions

### Issue 1: "Cannot connect to backend API"

**Symptoms:**
- Frontend shows connection errors
- Console shows "fetch" errors
- Backend URL not accessible

**Solutions:**
1. **Check XAMPP is running:**
   - Open XAMPP Control Panel
   - Start Apache and MySQL
   - Both should show green status

2. **Test backend directly:**
   - Open: `http://localhost/customer-management-app/backend/`
   - Should show: `{"message": "Customer Management API v1.0"}`

3. **Check project location:**
   - Project must be in: `C:\xampp\htdocs\customer-management-app\`
   - Not in: `C:\xampp\htdocs\` (missing folder)

4. **Test database connection:**
   - Open: `http://localhost/customer-management-app/backend/test`
   - Should show database status

### Issue 2: "Database connection failed"

**Symptoms:**
- Backend shows database errors
- API endpoints return 500 errors
- phpMyAdmin not accessible

**Solutions:**
1. **Check MySQL is running:**
   - XAMPP Control Panel → MySQL → Start
   - Should show green status

2. **Create database:**
   - Open: `http://localhost/phpmyadmin`
   - Create new database: `customer_management`
   - Import: `database_schema.sql`

3. **Check database credentials:**
   - Default: username `root`, password `` (empty)
   - If different, update `backend/config/config.php`

4. **Test database manually:**
   ```sql
   USE customer_management;
   SELECT COUNT(*) FROM customers;
   ```

### Issue 3: "Endpoint not found" or 404 errors

**Symptoms:**
- API calls return 404
- Backend routing not working
- .htaccess not working

**Solutions:**
1. **Check .htaccess file:**
   - File must exist in `backend/` folder
   - Apache mod_rewrite must be enabled

2. **Enable Apache modules:**
   - XAMPP Control Panel → Apache → Config → httpd.conf
   - Uncomment these lines:
     ```apache
     LoadModule rewrite_module modules/mod_rewrite.so
     LoadModule headers_module modules/mod_headers.so
     ```

3. **Check file permissions:**
   - All files should be readable
   - .htaccess should not be hidden

4. **Test routing manually:**
   - `http://localhost/customer-management-app/backend/` (root)
   - `http://localhost/customer-management-app/backend/api/customers` (customers)

### Issue 4: Frontend build errors

**Symptoms:**
- `npm install` fails
- `npm run dev` shows errors
- Dependencies missing

**Solutions:**
1. **Clear npm cache:**
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and reinstall:**
   ```bash
   cd frontend/customer-management-frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Check Node.js version:**
   ```bash
   node --version
   # Should be 18.0.0 or higher
   ```

4. **Use pnpm instead:**
   ```bash
   npm install -g pnpm
   pnpm install
   pnpm dev
   ```

### Issue 5: CORS errors

**Symptoms:**
- Browser shows CORS policy errors
- Frontend can't connect to backend
- Preflight requests fail

**Solutions:**
1. **Check CORS headers in backend:**
   - `backend/config/config.php` should set proper headers
   - `.htaccess` should handle OPTIONS requests

2. **Test CORS manually:**
   ```bash
   curl -X OPTIONS http://localhost/customer-management-app/backend/api/customers
   ```

3. **Check browser console:**
   - Look for CORS-related errors
   - Check Network tab for failed requests

## Debugging Steps

### Step 1: Test Backend Isolation
1. Open: `http://localhost/customer-management-app/backend/`
2. Should show API welcome message
3. If not, backend has issues

### Step 2: Test Database Connection
1. Open: `http://localhost/customer-management-app/backend/test`
2. Should show database status
3. If not, database has issues

### Step 3: Test Frontend Isolation
1. Comment out API calls temporarily
2. Frontend should load without errors
3. If not, frontend has build issues

### Step 4: Test API Endpoints
1. Test each endpoint individually:
   - `/customers`
   - `/customizations`
   - `/orders`
2. Each should return JSON data

## Environment-Specific Issues

### Windows Issues
- **Path separators**: Use `\` not `/` in file paths
- **File permissions**: Right-click → Properties → Security
- **Antivirus**: May block XAMPP or Node.js

### Different XAMPP Locations
- **Custom installation**: Update paths in `backend/config/config.php`
- **Port conflicts**: Change Apache port in XAMPP if 80 is busy
- **Different MySQL credentials**: Update database config

### Network/Firewall Issues
- **Windows Firewall**: Allow XAMPP and Node.js
- **Antivirus**: Add exceptions for development folders
- **Corporate networks**: May block localhost

## Getting Help

### Check Logs
- **Apache logs**: `C:\xampp\apache\logs\error.log`
- **MySQL logs**: `C:\xampp\mysql\data\mysql_error.log`
- **Browser console**: F12 → Console tab
- **Network tab**: F12 → Network tab

### Common Error Messages
- **"Connection refused"**: Service not running
- **"Permission denied"**: File permission issues
- **"Module not found"**: Apache module disabled
- **"Class not found"**: PHP include path issues

### Reset Everything
1. Stop all services
2. Delete and recreate database
3. Restart XAMPP
4. Reinstall frontend dependencies
5. Test step by step

## Success Indicators

✅ **Backend working**: `http://localhost/customer-management-app/backend/` shows API info  
✅ **Database connected**: `http://localhost/customer-management-app/backend/test` shows success  
✅ **Frontend loading**: `http://localhost:5173` shows dashboard  
✅ **API calls working**: Frontend can fetch data from backend  
✅ **No console errors**: Browser console shows no red errors  

If you still have issues after following this guide, please share:
1. Error messages from browser console
2. Error messages from backend URLs
3. Your system information (Windows version, XAMPP version, Node.js version)
4. Steps you've already tried
