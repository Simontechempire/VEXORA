# Security Policy

## Supported release
Security reports are currently accepted for the default branch of this repository.

## Reporting a vulnerability
Please do not publish credentials, exploit details or sensitive user data in a public issue. Use GitHub's private vulnerability reporting for this repository when available. If private reporting is unavailable, contact the repository owner privately through a verified contact channel.

Include the affected path, impact, reproduction steps and any suggested mitigation. Do not include real API keys or other secrets.

## Secret handling
- Treat Groq and Gemini API keys as server-only secrets.
- Configure keys in Render's environment settings.
- Rotate a key immediately if it is exposed.
- Remove leaked secrets from active code and history where possible; deleting a file alone does not invalidate a leaked key.
- Keep production CORS origins restricted to the deployed VEXORA frontend.

## Response
The maintainers will assess reports, work on a fix and coordinate disclosure after a mitigation is available. Do not test against systems or accounts you do not own or have permission to assess.
