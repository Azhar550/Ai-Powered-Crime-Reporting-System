@echo off
REM Email Notifications Database Migration Script (Windows)
REM This script sets up the database for email notifications

echo.
echo Email Notifications Setup Script
echo.
echo 04 Running Prisma Migration for Email Notifications...
echo.

REM Check if package.json exists
if not exist "package.json" (
    echo Error: package.json not found. Please run this from the project root.
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo Error installing dependencies
    pause
    exit /b 1
)

echo.
echo Running Prisma migration...
call npx prisma migrate dev --name add_email_notifications

if errorlevel 1 (
    echo Error running migration
    pause
    exit /b 1
)

echo.
echo Migration complete!
echo.
echo Next steps:
echo 1. Configure email provider in .env.local
echo 2. See EMAIL_CONFIGURATION.md for detailed setup
echo 3. Test email sending with a test report
echo.
pause
