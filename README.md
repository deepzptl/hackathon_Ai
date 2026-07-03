# MongoDB Query Assistant

A small frontend and backend that turns plain-English questions into read-only MongoDB shell queries using Gemini. It generates queries only; it does not connect to or execute anything against MongoDB.

## Run locally

1. Keep the Gemini key in `.env` as either `gemini_api_key=...` (already supported) or `GEMINI_API_KEY=...`.
2. Install and start:

```bash
npm install
npm run dev
```

3. Open <http://localhost:3000>.

To choose a different Gemini model, add `GEMINI_MODEL=...` to `.env`. The default is `gemini-2.5-flash`.

## Deploy to Vercel

Import the repository in Vercel or run `vercel`. Add `GEMINI_API_KEY` in the Vercel project's environment variables. The Express app is exposed as a Vercel Function through `api/index.js`.

## Schema

The prompt schema is in `schema.js`. Update the collection and field names there so they exactly match the real MongoDB database.
