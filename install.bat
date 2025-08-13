@echo off
setlocal EnableDelayedExpansion

echo 🚀 Installing Recruit Raptor - AI Recruitment Dashboard
echo ==================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected: 
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed. Please install npm.
    pause
    exit /b 1
)

echo ✅ npm detected: 
npm --version

echo.
echo 📦 Installing dependencies...
echo This may take a few minutes...

REM Install dependencies
npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies. Please check the errors above.
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.
echo 🎉 Installation completed successfully!
echo.
echo To start the application:
echo   npm run dev
echo.
echo Then open your browser to: http://localhost:5000
echo.
echo 📝 Configuration (Optional):
echo   • For AI features, add API keys in the Settings page
echo   • OpenAI: Get key from https://platform.openai.com/api-keys
echo   • Gemini: Get key from https://aistudio.google.com/app/apikey
echo   • Ollama: Install from https://ollama.ai/ for local AI
echo.
echo 📚 For detailed instructions, see README.md
echo.
echo Happy recruiting! 🎯
echo.
pause