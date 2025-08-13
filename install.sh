#!/bin/bash

# Recruit Raptor Installation Script
# This script automates the installation process for Recruit Raptor

set -e  # Exit on any error

echo "🚀 Installing Recruit Raptor - AI Recruitment Dashboard"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node --version)"
    exit 1
fi

echo "✅ Node.js $(node --version) detected"

# Check if npm is available
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm $(npm --version) detected"

echo ""
echo "📦 Installing dependencies..."
echo "This may take a few minutes..."

# Install dependencies
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies. Please check the errors above."
    exit 1
fi

echo ""
echo "🎉 Installation completed successfully!"
echo ""
echo "To start the application:"
echo "  npm run dev"
echo ""
echo "Then open your browser to: http://localhost:5000"
echo ""
echo "📝 Configuration (Optional):"
echo "  • For AI features, add API keys in the Settings page"
echo "  • OpenAI: Get key from https://platform.openai.com/api-keys"
echo "  • Gemini: Get key from https://aistudio.google.com/app/apikey"
echo "  • Ollama: Install from https://ollama.ai/ for local AI"
echo ""
echo "📚 For detailed instructions, see README.md"
echo ""
echo "Happy recruiting! 🎯"