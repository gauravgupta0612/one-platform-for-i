<!-- AI Integration Platform - Copilot Instructions -->

# AI Integration Platform - Development & Customization Guide

## Project Overview

This is a full-stack AI Integration Platform (v1.0.0) that enables users to:
- Chat with multiple AI models (OpenAI, Claude, Gemini, HuggingFace)
- Generate images with DALL-E 3
- Analyze and debug code
- Translate text between languages

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite 5 (hot module replacement)
- Responsive CSS3 (mobile-first)
- Custom hooks for state management

### Backend
- Node.js + Express
- TypeScript with strict mode
- Multiple AI service integrations
- RESTful API architecture

## Key Directories

```
/client/          - React frontend (port 5173)
  /src/components - Reusable React components
  /src/styles     - CSS files (responsive)
  /src/hooks      - Custom hooks
  /src/types      - TypeScript interfaces
  /src/utils      - API client, constants

/server/          - Express backend (port 5000)
  /services       - AI provider integrations
  /routes         - API endpoint handlers
  /types          - Shared TypeScript types
  /middleware     - Error handling, etc
```

## Common Development Tasks

### Adding a New AI Provider

1. Create service in `server/services/newProviderService.ts`
2. Implement `chat()` method matching `ChatRequest`/`ChatResponse`
3. Add route handler in `server/routes/chatRoutes.ts`
4. Update `constants.ts` with provider info

### Adding a New Use Case

1. Create React component: `client/src/components/NewFeature.tsx`
2. Create styles: `client/src/styles/NewFeature.css`
3. Add to `USE_CASES` constant in `client/src/utils/constants.ts`
4. Import and render in `client/src/App.tsx`

### Responsive Design Pattern

- Mobile-first approach (styles for mobile, then media queries)
- Breakpoints: 480px, 768px, 1024px
- Use CSS Grid for layouts
- Test with DevTools device emulation

## Environment Setup

```bash
# 1. Copy and populate .env
cp .env.example .env

# 2. Install dependencies
npm install && cd client && npm install

# 3. Start development
npm run dev

# 4. Backend: http://localhost:5000
# 5. Frontend: http://localhost:5173
```

## API Design Pattern

All API endpoints return consistent JSON:
```json
{
  "response": "...",
  "tokens": 42,
  "provider": "openai"
}

// Error
{
  "success": false,
  "error": "descriptive message"
}
```

## Component Structure

```typescript
interface ComponentProps {
  config: AIConfig | null;
  // other props...
}

const Component: React.FC<ComponentProps> = ({ config }) => {
  const [state, setState] = useState(...);
  
  const handleSubmit = async (e: React.FormEvent) => {
    // Form handling
  };
  
  return <div>...</div>;
};
```

## Code Style Guidelines

- Use TypeScript strict mode
- Name React components with PascalCase
- Name utilities/hooks with camelCase
- Use semantic HTML
- CSS classes: kebab-case
- Error messages: User-friendly, not technical

## Performance Optimization

- Lazy load components if needed
- Memoize expensive computations
- Use proper key props in lists
- Minimize re-renders with hooks
- Optimize images and assets

## Testing (When Needed)

- Unit tests: Jest + React Testing Library
- API tests: Postman or curl
- Manual testing: Chrome DevTools

## Deployment Checklist

- [ ] Set production environment variables in `.env`
- [ ] Build: `npm run build`
- [ ] Test production build locally
- [ ] Configure CORS for production domain
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS

## Troubleshooting Quick Reference

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change PORT in .env |
| Module not found | Run `npm install` |
| CORS error | Check proxy in vite.config.ts |
| TypeScript errors | Run `npm run build` |
| Hot reload not working | Check Vite config |

## Security Reminders

- API keys go to `.env`, never in code
- Validate all user inputs on backend
- Use HTTPS in production
- Implement rate limiting for APIs
- Sanitize error messages

---

For detailed API docs, see README.md. For component usage, check JSDoc comments in source files.
