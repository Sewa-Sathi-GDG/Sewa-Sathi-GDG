# Sewa-Sathi Backend

REST API for the Sewa-Sathi government-services assistant.

## Requirements

- Node.js 20 or newer
- A Google Gemini API key

## Setup

1. Install dependencies:

   `npm install`

2. Copy `.env.example` to `.env`.

3. Add your Gemini API key to `GEMINI_API_KEY`.

4. Start the development server:

   `npm run dev`

The API runs at `http://localhost:5000` by default.

## Endpoints

### Health check

`GET /api/health`

### Ask the assistant

`POST /api/assistant/ask`

Request body:

```json
{
  "question": "नेपालमा पासपोर्ट कसरी बनाउने?",
  "language": "ne"
}
```

Use `"language": "en"` for English.

Successful response:

```json
{
  "success": true,
  "data": {
    "question": "नेपालमा पासपोर्ट कसरी बनाउने?",
    "answer": "Assistant response...",
    "language": "ne"
  }
}
```

The Gemini API key must remain in the backend environment and must never be placed in frontend code.
