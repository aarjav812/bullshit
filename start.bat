@echo off
echo ================================
echo Starting FactorLens...
echo ================================
echo.

cd project\frontend

echo Checking if dependencies are installed...
if not exist "node_modules" (
    echo Dependencies not found! Running setup...
    call npm install
)

echo.
echo Starting development server...
echo.
echo ================================
echo FactorLens will open at:
echo http://localhost:3000
echo ================================
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev
