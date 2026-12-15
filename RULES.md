# VEXORA Project Rules

These rules apply to contributors, maintainers, automated agents and deployments.

## 1. Security
- Never commit API keys, access tokens, passwords, private keys, session cookies or production database credentials.
- Keep Groq and Gemini credentials on the server. Browser code must never call either provider directly with a secret.
- Store production secrets in Render environment settings or the secret manager of the hosting platform.
- Do not log authorization headers, API keys, full private prompts or other sensitive user data.
- Validate all untrusted input on the server and keep request size and rate limits enabled.
- Report suspected vulnerabilities privately using the process in `SECURITY.md`.

## 2. Engineering
- Prefer small, reviewable changes with clear commit messages.
- Do not add fake providers, mock production responses, placeholder success states or simulated integrations.
- A feature must report unavailable when its real dependency is not configured.
- Keep API contracts documented and preserve backwards compatibility where practical.
- Add tests for security-sensitive and business-critical behavior.
- Do not claim a service is deployed, tested or production-ready unless that status has been verified.

## 3. AI behavior
- VEXORA must be honest about uncertainty, limitations and tool availability.
- Do not present generated answers as verified facts when they have not been checked.
- Do not expose system prompts, credentials, private user content or internal operational data.
- Apply provider safety policies and applicable law.

## 4. Data and privacy
- Collect only data needed to provide the requested feature.
- Explain data retention before introducing server-side conversation storage or analytics.
- Do not sell, publish or expose private conversation data.
- Provide a clear deletion path before launching accounts or persistent cloud history.

## 5. Releases
- Run the repository checks before merging.
- Review dependency and security changes.
- Configure CORS with the exact deployed frontend origin.
- Verify health and a real provider request after deployment.
- Keep a rollback path for production releases.
