@echo off
echo ========================================
echo Customer Management App - Universal Setup
echo ========================================
echo.

echo Checking prerequisites...
echo.

REM Check if XAMPP is installed
if not exist "C:\xampp\htdocs" (
    echo ERROR: XAMPP not found in C:\xampp\htdocs
    echo Please install XAMPP first from: https://www.apachefriends.org/
    echo.
    pause
    exit /b 1
)

echo ✓ XAMPP found
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js found
node --version
echo.

REM Check if project is in correct location
if not exist "C:\xampp\htdocs\customer-management-app" (
    echo ERROR: Project not found in C:\xampp\htdocs\customer-management-app
    echo Please copy the project to the correct location
    echo.
    pause
    exit /b 1
)

echo ✓ Project found in correct location
echo.

echo Starting XAMPP services...
echo.

REM Start XAMPP services
cd /d "C:\xampp"
start /min xampp-control.exe

echo Waiting for XAMPP to start...
timeout /t 5 /nobreak >nul

REM Check if Apache is running
netstat -an | find "LISTENING" | find ":80" >nul
if %errorlevel% neq 0 (
    echo WARNING: Apache may not be running. Please start it manually in XAMPP Control Panel
    echo.
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Open XAMPP Control Panel and start Apache + MySQL
echo 2. Create database 'customer_management' in phpMyAdmin
echo 3. Import database_schema.sql
echo 4. Open new terminal and run: cd frontend\customer-management-frontend
echo 5. Run: npm install
echo 6. Run: npm run dev
echo.
echo Test URLs:
echo - Backend: http://localhost/customer-management-app/backend/
echo - Frontend: http://localhost:5173
echo - Database: http://localhost/phpmyadmin
echo.
pause
