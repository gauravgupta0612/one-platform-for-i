#!/bin/bash
# Project Structure Verification Script

echo "🔍 Verifying AI Integration Platform Project Structure..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
total=0
found=0

check_file() {
    total=$((total + 1))
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        found=$((found + 1))
    else
        echo -e "${RED}✗${NC} $1"
    fi
}

check_dir() {
    total=$((total + 1))
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        found=$((found + 1))
    else
        echo -e "${RED}✗${NC} $1/"
    fi
}

echo "📁 Root Files:"
check_file "package.json"
check_file ".env.example"
check_file "README.md"
check_file "QUICKSTART.md"
check_file "Dockerfile"
check_file "docker-compose.yml"
check_file ".eslintrc.json"

echo ""
echo "📁 Server Files:"
check_dir "server"
check_file "server/index.ts"
check_dir "server/services"
check_file "server/services/openaiService.ts"
check_file "server/services/anthropicService.ts"
check_file "server/services/googleService.ts"
check_file "server/services/huggingfaceService.ts"
check_dir "server/routes"
check_file "server/routes/chatRoutes.ts"
check_file "server/routes/imageRoutes.ts"
check_dir "server/middleware"
check_file "server/middleware/errorHandler.ts"
check_dir "server/types"
check_file "server/types/index.ts"

echo ""
echo "📁 Client Files:"
check_dir "client"
check_file "client/package.json"
check_file "client/vite.config.ts"
check_file "client/index.html"
check_dir "client/src"
check_file "client/src/App.tsx"
check_file "client/src/main.tsx"
check_dir "client/src/components"
check_file "client/src/components/ChatInterface.tsx"
check_file "client/src/components/ConfigForm.tsx"
check_file "client/src/components/ImageGenerator.tsx"
check_file "client/src/components/CodeAnalyzer.tsx"
check_file "client/src/components/Translator.tsx"
check_file "client/src/components/UseCaseSelector.tsx"
check_dir "client/src/styles"
check_file "client/src/styles/index.css"
check_file "client/src/styles/App.css"
check_dir "client/src/hooks"
check_file "client/src/hooks/useChat.ts"
check_dir "client/src/utils"
check_file "client/src/utils/api.ts"
check_file "client/src/utils/constants.ts"
check_dir "client/src/types"
check_file "client/src/types/index.ts"

echo ""
echo "📁 Configuration Files:"
check_file ".github/copilot-instructions.md"
check_file ".env.development"
check_file ".env.production"
check_file ".gitignore"
check_file "nginx.conf"
check_file "pre-commit.sh"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "Summary: ${GREEN}${found}/${total}${NC} files verified"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ $found -eq $total ]; then
    echo -e "${GREEN}✅ All files verified! Ready to install dependencies.${NC}"
    exit 0
else
    echo -e "${YELLOW}⚠️  Some files are missing. Review the output above.${NC}"
    exit 1
fi
