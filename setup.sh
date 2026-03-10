#!/bin/bash
# AI Integration Platform - Quick Start Script

echo "🚀 AI Integration Platform v1.0.0 - Setup Script"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 16 or later"
    exit 1
fi

echo "✅ Node.js $(node -v) found"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm"
    exit 1
fi

echo "✅ npm $(npm -v) found"
echo ""

# Setup
read -p "Do you want to install dependencies? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📦 Installing root dependencies..."
    npm install
    
    echo "📦 Installing client dependencies..."
    cd client
    npm install
    cd ..
    
    echo "✅ Dependencies installed successfully!"
fi

echo ""
echo "📝 Next Steps:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "1. Configure Environment Variables:"
echo "   cp .env.example .env"
echo "   # Edit .env with your API keys"
echo ""
echo "2. Run Development Server:"
echo "   npm run dev"
echo ""
echo "3. Open in Browser:"
echo "   http://localhost:5173"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📚 Documentation:"
echo "   - QUICKSTART.md - 5-minute setup"
echo "   - README.md     - Full documentation"
echo ""
echo "🎯 API Keys Needed:"
echo "   - OpenAI: https://platform.openai.com/api-keys"
echo "   - Claude: https://console.anthropic.com/"
echo "   - Google: https://makersuite.google.com/app/apikey"
echo "   - HuggingFace: https://huggingface.co/settings/tokens"
echo ""
