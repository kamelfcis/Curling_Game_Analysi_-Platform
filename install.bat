@echo off
echo Installing Curling Game Analysis Platform MVP...
echo.

echo Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo Error installing dependencies!
    pause
    exit /b 1
)

echo.
echo Installation complete!
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo The application will be available at http://localhost:3000
echo.
pause
