# VEXORA AI

**Intelligence Beyond Limits.**

VEXORA is an AI assistant platform powered initially by Groq and Google Gemini. The first release is a production-oriented chatbot foundation; the wider model, developer API, research and cloud products will be built in later phases.

## Architecture

- `apps/web`: static responsive chat client, deployed to Vercel.
- `apps/api`: Node.js/Express API and provider adapters, deployed to Render.
- Provider secrets remain on the API service and must never be placed in frontend variables.

## Deploy

### Render API

Create a Web Service from this repository:
- Root Directory: `apps/api`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment: `GROQ_API_KEY`, `GEMINI_API_KEY`, `WEB_ORIGIN`

Set `WEB_ORIGIN` to the deployed Vercel URL. Add `GROQ_MODEL` or `GEMINI_MODEL` only if you want to override defaults.

### Vercel frontend

Import this repository into Vercel:
- Root Directory: `apps/web`
- Framework Preset: Other
- Build Command: leave empty
- Output Directory: `.`
- Environment Variable: `VITE_API_BASE_URL` is not required for this static first release; set `API_BASE_URL` in `config.js` to your Render URL after deployment.

The web client reads `apps/web/config.js`. Update its API base URL to the Render service URL before deploying the frontend.

## Local development

1. Copy `apps/api/.env.example` to `apps/api/.env` and add at least one provider key.
2. In `apps/api`, run `npm install && npm run dev`.
3. Serve `apps/web` with any static server and set its API URL in `config.js`.

## Current capabilities

- Groq chat completions with streaming.
- Gemini generateContent responses.
- Provider/model selection and capability discovery endpoint.
- Browser-side conversation history.
- Input validation, basic per-IP rate limiting, CORS allow-list and security headers.

Authentication, server-side durable chat storage, billing, admin tools, public developer keys and proprietary model training are not included in this first batch and must be implemented before public multi-user launch.

## License

MIT. See [LICENSE](LICENSE).

## Project policies and deployment

- [Project rules](RULES.md)
- [Contributing guide](CONTRIBUTING.md)
- [Community code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Hosting guide](DEPLOYMENT.md)

Read `DEPLOYMENT.md` before creating the Render and Vercel services. The frontend API URL in `apps/web/config.js` must be changed to the real Render URL after the API deployment. Provider keys belong only in Render environment variables.
