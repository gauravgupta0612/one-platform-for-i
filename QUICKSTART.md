# QUICKSTART GUIDE - AI Integration Platform v1.0.0

## 🎯 5-Minute Setup

### Step 1: Get API Keys
- OpenAI: https://platform.openai.com/api-keys
- Claude: https://console.anthropic.com/
- Google: https://makersuite.google.com/app/apikey
- HuggingFace: https://huggingface.co/settings/tokens
- **Groq**: https://console.groq.com (⭐ Fastest option!)

### Step 2: Setup Project
```bash
# Install dependencies
npm install && cd client && npm install && cd ..

# Copy environment template
cp .env.example .env

# Edit .env with your API keys
# OPENAI_API_KEY=sk-...
# ANTHROPIC_API_KEY=sk-ant-...
# GOOGLE_API_KEY=AIza...
# HUGGINGFACE_API_KEY=hf_...
# GROQ_API_KEY=gsk_... (⭐ Recommended for speed!)
```

### Step 3: Run Application
```bash
npm run dev
```

### Step 4: Open Browser
Visit: **http://localhost:5173**

## 📱 First Time User

1. **Choose AI Provider** → Select from dropdown (e.g., OpenAI)
2. **Enter API Key** → Paste your actual API key
3. **Select Model** → Pick a model for that provider
4. **Adjust Settings** → Temperature & Max Tokens (optional)
5. **Click "Configure AI"** → Ready to use!

## 💬 Use the Platform

### Chat Interface
- Type a message and hit Send
- Get instant responses from your AI
- See conversation history
- Try multiple providers

### Image Generator (OpenAI only)
- Describe the image you want
- Click "Generate Image"
- Download the result

### Code Analyzer
- Paste your code
- Select programming language
- Get AI analysis and suggestions

### Translator
- Enter text in any language
- Select source & target languages
- Get instant translation

## 🔧 Development Commands

```bash
# Development (hot reload)
npm run dev

# Backend only
npm run dev:server

# Frontend only
npm run dev:client

# Production build
npm run build

# Production start
npm start

# Linting
npm run lint
```

## 📊 Architecture Overview

```
User interacts with React UI (http://localhost:5173)
        ↓
  Vite Dev Server
        ↓
  React Components
        ↓
   API Calls to Express Backend (http://localhost:5000)
        ↓
   AI Service Handlers (OpenAI, Claude, etc.)
        ↓
   External AI APIs
```

## ✅ Verification Checklist

- [ ] Node.js 16+ installed: `node -v`
- [ ] npm installed: `npm -version`
- [ ] Dependencies installed: `npm install` (no errors)
- [ ] .env configured with API keys
- [ ] Backend running: `npm run dev:server` (port 5000)
- [ ] Frontend running: `npm run dev:client` (port 5173)
- [ ] Can access: http://localhost:5173
- [ ] Can configure AI provider
- [ ] Can send/receive messages

## 🚨 Troubleshooting

### Port Already in Use
```bash
# Kill process using port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Change port in .env: PORT=5001
```

### API Key Errors
- ✅ Verify key is copied completely
- ✅ Check key hasn't expired
- ✅ Confirm API quota available
- ✅ Ensure correct key for selected provider

### CORS Errors
- Frontend and backend on correct ports
- Check vite.config.ts proxy settings
- Restart dev servers

### Dependencies Missing
```bash
# Reinstall everything
rm -rf node_modules client/node_modules
npm install
cd client && npm install && cd ..
```

## 📚 What's Inside

### Frontend Features
✅ Multi-provider AI integration
✅ Responsive UI (mobile/tablet/desktop)
✅ Real-time conversation updates
✅ Image generation support
✅ Code analysis tool
✅ Multi-language translator
✅ Server health monitoring

### Backend Features
✅ Express REST API
✅ TypeScript strict mode
✅ Multiple AI service integrations
✅ Error handling middleware
✅ CORS support
✅ Async request handling

## 🎓 Key Files to Review

- **Frontend Entry**: `client/src/App.tsx`
- **Backend Entry**: `server/index.ts`
- **AI Services**: `server/services/`
- **API Routes**: `server/routes/`
- **Components**: `client/src/components/`
- **Styles**: `client/src/styles/`

## 🚀 Next Steps

1. ✅ Get this setup running
2. ➡️  Configure your first AI provider
3. ➡️  Experiment with different models
4. ➡️  Try all use cases (chat, images, code, translate)
5. ➡️  Read README.md for deeper docs
6. ➡️  Explore the code structure
7. ➡️  Customize and extend!

## 📞 Support

- **Full Docs**: Read `README.md`
- **Dev Guide**: `.github/copilot-instructions.md`
- **Bug Reports**: Share error messages from console/terminal
- **Questions**: Check the codebase comments

---

**Version**: 1.0.0 | **Date**: March 9, 2026 | **Status**: Production Ready

Happy coding! 🎉
