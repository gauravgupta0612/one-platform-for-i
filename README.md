# AI Integration Platform v1.0.0 🤖

Unified AI Integration Platform supporting multiple AI models with a responsive React UI and Node.js backend. Use all major AI providers (OpenAI, Anthropic Claude, Google Gemini, HuggingFace) in a single platform.

## ✨ Features

### Supported AI Providers
- **OpenAI** - GPT-4, GPT-3.5-Turbo, DALL-E 3
- **Anthropic** - Claude 3 (Haiku, Sonnet, Opus)
- **Google** - Gemini Pro, Gemini Pro Vision
- **HuggingFace** - GPT-2, Llama 2, Falcon, and more
- **Groq** - Llama 3.1, Mixtral 8x7B (Ultra-fast inference)

### Core Functionalities
- 💬 **AI Chat Assistant** - Real-time conversations with multiple AI models
- 🖼️ **Image Generation** - Create images with DALL-E 3 (OpenAI exclusive)
- ⚙️ **Code Analysis** - Analyze, debug, and get suggestions for code
- 🌐 **Translation** - Translate text between 12+ languages

### Technical Features
- ✅ Responsive UI optimized for desktop, tablet, and mobile
- ✅ Form-based AI configuration (no server-side config needed)
- ✅ Secure API key management (stored locally in browser)
- ✅ TypeScript throughout for type safety
- ✅ Real-time message updates with loading indicators
- ✅ Error handling and server health monitoring
- ✅ RESTful API with Express backend
- ✅ Modern React 18 with hooks

## 📂 Project Structure

```
ai-models/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── styles/         # CSS files (responsive)
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utilities and API calls
│   │   ├── App.tsx         # Main App component
│   │   └── main.tsx        # Entry point
│   ├── public/             # Static assets
│   ├── index.html          # HTML template
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.ts      # Vite configuration
│   └── tsconfig.json       # TypeScript config
│
├── server/                 # Node.js/Express backend
│   ├── services/           # AI service integrations
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── types/              # TypeScript types
│   └── index.ts            # Server entry point
│
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore rules
├── package.json            # Root package.json
├── tsconfig.json           # Root TypeScript config
└── README.md               # This file
```

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 16+ and npm
- API keys from at least one AI provider:
  - [OpenAI API](https://platform.openai.com/api-keys)
  - [Anthropic API](https://console.anthropic.com/)
  - [Google AI Studio](https://makersuite.google.com/app/apikey)
  - [HuggingFace API](https://huggingface.co/settings/tokens)

### 2. Setup Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your API keys
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
GOOGLE_API_KEY=AIza...
HUGGINGFACE_API_KEY=hf_...
```

### 3. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd client && npm install && cd ..

# Install backend dependencies (if not already done)
npm install
```

### 4. Development Mode

```bash
# Start both frontend (port 5173) and backend (port 5000)
npm run dev

# Or start separately:
npm run dev:server     # Terminal 1 - Backend on http://localhost:5000
npm run dev:client     # Terminal 2 - Frontend on http://localhost:5173
```

### 5. Access the Application

Open your browser and navigate to: **http://localhost:5173**

## 🏗️ Production Build

```bash
# Build both frontend and backend
npm run build

# Start production server
npm start
```

## 📖 Usage Guide

### Configuration
1. Fill in the AI Configuration form with:
   - **Provider**: Select your AI provider
   - **Model**: Choose a model for that provider
   - **API Key**: Your provider's API key (stored locally only)
   - **Temperature**: Control randomness (0 = deterministic, 2 = creative)
   - **Max Tokens**: Limit response length

### Use Cases

#### 💬 AI Chat
- Send messages and get intelligent responses
- Conversation history is maintained
- Supports all AI providers

#### 🖼️ Image Generation
- **Provider**: OpenAI only (uses DALL-E 3)
- Enter a prompt in English
- Download generated images

#### ⚙️ Code Analysis
- Paste code in any supported language
- Select the programming language
- Get analysis, issues, and suggestions

#### 🌐 Translation
- Select source and target languages
- Supports 12+ languages
- Swap languages with the ⇄ button
- Get accurate translations

## 🔌 API Endpoints

### Chat API
```bash
POST /api/chat
Content-Type: application/json

{
  "message": "Hello!",
  "config": {
    "provider": "openai",
    "model": "gpt-4o-mini",
    "apiKey": "sk-...",
    "temperature": 0.7,
    "maxTokens": 2000
  },
  "conversationHistory": []
}

Response:
{
  "response": "Hi! How can I help?",
  "tokens": 42,
  "provider": "openai"
}
```

### Image Generation API
```bash
POST /api/generate-image
Content-Type: application/json

{
  "prompt": "A sunset over the ocean",
  "config": { ... },
  "size": "1024x1024"
}

Response:
{
  "imageUrl": "https://...",
  "revisedPrompt": "...",
  "provider": "openai"
}
```

### Health Check
```bash
GET /api/health

Response:
{
  "status": "ok",
  "timestamp": "2026-03-09T12:00:00.000Z"
}
```

## 🎨 Responsive Design

The platform is fully responsive:

- **Desktop** (1024px+): Full sidebar + main content
- **Tablet** (768px - 1023px): Stacked layout, adjusted spacing
- **Mobile** (< 768px): Single column, optimized touch targets

All components adapt automatically using CSS media queries.

## 🔒 Security Notes

- **API Keys**: Stored in `.env` file (never in code)
- **Client-side Keys**: Can optionally be sent from frontend (user responsibility)
- **HTTPS**: Use in production (not enforced in dev)
- **CORS**: Configured for development (adjust in `server/index.ts` for production)

## 🛠️ Technology Stack

### Frontend
- React 18.2.0
- TypeScript 5.3
- Vite 5.0 (build tool)
- Axios (HTTP client)
- CSS3 (custom styles, no framework)

### Backend
- Node.js + Express 4.18
- TypeScript 5.3
- Nodemon (development)
- CORS enabled
- Multer (file uploads)

### AI SDKs
- openai: `^4.24.0`
- @anthropic-ai/sdk: `^0.13.0`
- @google/generative-ai: `^0.1.3`
- axios (for HuggingFace)

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |
| `ANTHROPIC_API_KEY` | Claude API key | `sk-ant-...` |
| `GOOGLE_API_KEY` | Gemini API key | `AIza...` |
| `HUGGINGFACE_API_KEY` | HuggingFace token | `hf_...` |
| `GROQ_API_KEY` | Groq API key | `gsk_...` |
| `GROQ_API_BASE_URL` | Groq API endpoint | `https://api.groq.com/openai/v1` |
| `PORT` | Backend server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `CLIENT_URL` | Frontend URL | `http://localhost:5173` |

## 🆘 Troubleshooting

### Server not starting?
```bash
# Check if port 5000 is in use
# On Windows:
netstat -ano | findstr :5000

# Kill the process if needed
taskkill /PID <PID> /F
```

### API key doesn't work?
- Verify the key is correct (copy from provider dashboard)
- Check API quota haven't been exceeded
- Ensure the model name matches the provider

### CORS errors?
- Frontend should be http://localhost:5173
- Backend http://localhost:5000
- Check Vite proxy in `client/vite.config.ts`

### TypeScript errors?
```bash
# Rebuild TypeScript
npm run build
```

## 📦 Building for Production

```bash
# Build everything
npm run build

# Creates:
# - client/dist/ (React app)
# - dist/server/ (compiled backend)

# Start production server
npm start

# Server will listen on port specified in .env or 5000
```

## 🤝 Contributing

Feel free to extend this platform:

1. **Add new use cases**: Create components in `client/src/components/`
2. **Add new providers**: Create services in `server/services/`
3. **Customize UI**: Modify CSS files in `client/src/styles/`
4. **Add features**: Follow the modular structure

## 📄 License

MIT License - Free to use and modify

## 🎯 Roadmap

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] Chat history persistence
- [ ] Voice input/output
- [ ] Advanced prompt templates
- [ ] Rate limiting
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)

## 💡 Version Info

**Current Version**: 1.0.0  
**Release Date**: March 9, 2026  
**Status**: Production Ready

---

**Need help?** Check the API documentation in `server/routes/` or review component examples in `client/src/components/`
