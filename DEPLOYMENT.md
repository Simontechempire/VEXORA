# VEXORA Hosting Guide

VEXORA's current first release uses a static website on Vercel and a Node.js API on Render.

## 1. Deploy the API to Render
1. In Render, create a **New Web Service** and connect `Simontechempire/VEXORA`.
2. Select branch `main`.
3. Set Root Directory to `apps/api`.
4. Set Build Command to `npm install`.
5. Set Start Command to `npm start`.
6. Add environment variables:
   - `NODE_ENV=production`
   - `GROQ_API_KEY` = your Groq key (if using Groq)
   - `GEMINI_API_KEY` = your Gemini key (if using Gemini)
   - `WEB_ORIGIN` = the exact Vercel website origin, for example `https://your-project.vercel.app`
7. Deploy and wait for the service to become live.

Check `https://YOUR-RENDER-SERVICE.onrender.com/health`. The response should have `status: "ok"` and show which providers are configured. Never paste provider keys into chat, GitHub files or frontend settings.

## 2. Deploy the website to Vercel
1. Import the same GitHub repository into Vercel.
2. Set Root Directory to `apps/web`.
3. Use the **Other** framework preset.
4. Leave the Build Command empty and use `.` as the Output Directory.
5. Deploy the site.

## 3. Connect the website to the API
After Render gives you its real service URL, edit `apps/web/config.js` in GitHub. Replace the API URL value with your actual Render URL, without a trailing slash. Commit the change and let Vercel redeploy.

Example format only: `https://your-real-service.onrender.com`. Do not leave the sample URL in production.

Then confirm:
- The Vercel site loads over HTTPS.
- The sidebar reports that the API is connected.
- The model list shows each configured provider.
- A real chat request succeeds.

If the browser reports a CORS error, make sure Render's `WEB_ORIGIN` exactly matches the Vercel origin, including the scheme and any custom domain. Redeploy the API after changing it.

## 4. Important limitations
The current release stores chat history in the user's browser. It does not yet provide user accounts, cloud-synced chat history, billing, admin controls or a public developer API. Do not advertise those as available.

The repository includes a Render Blueprint at `render.yaml`. Review the service and enter the secret values in Render before deployment. A successful GitHub commit does not mean a Render or Vercel deployment has completed.
