# Contributing to VEXORA

Thank you for helping improve VEXORA.

## Before changing code
1. Read [RULES.md](RULES.md) and [SECURITY.md](SECURITY.md).
2. Open an issue for significant features or architectural changes.
3. Keep changes focused and avoid unrelated formatting churn.

## Development
- Use Node.js 20 or newer for the current JavaScript API and web client.
- Install API dependencies from `apps/api` with `npm install`.
- Run `npm run check` from the repository root before submitting.
- Never put provider keys in frontend files or commit local `.env` files.

## Pull requests
Include:
- What changed and why.
- How the change was tested.
- Required environment-variable or deployment changes.
- Screenshots for visible UI changes where useful.

Do not mark checks as passed unless they were actually run.
