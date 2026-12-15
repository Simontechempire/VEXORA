# VEXORA secrets policy

- Store Groq and Gemini keys only in server environment variables or a managed secret store.
- Never put provider keys in Vercel client variables, mobile apps, browser bundles, or Git commits.
- Rotate keys exposed in chat, issues, logs, or public source control.
- Use HTTPS and constant-time webhook signature checks.
- Add authentication, per-user quotas, rate limits, and request-size limits before public launch.
- The included SQL files are starting migrations, not a complete identity system.
