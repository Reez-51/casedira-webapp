# Namati Casework (Vite + React + Tailwind CSS)

Black and gold casework dashboard for community paralegals: triage hero, pending follow-ups, case categories, caseload cards, case panel with AI follow-up drafts, an offline queue and light and dark themes.

## Run it on your computer
```bash
npm install
npm run dev        # opens at http://localhost:5173
```

## Where to change things
| What | File |
|---|---|
| Brand colours | `tailwind.config.js` (gold) and `src/index.css` (light and dark surfaces) |
| Font (Satoshi) | `index.html` (the Fontshare link) and `tailwind.config.js` (`fontFamily`) |
| Greeting and user name | `src/components/Header.jsx` and `USER` in `src/App.jsx` |
| Sidebar menu | `src/components/Sidebar.jsx` |
| Backend calls and sample data | `src/lib/api.js` |
| Offline queue | `src/hooks/useQueue.js` and `src/lib/queue.js` |

## Connect your backend
Copy `.env.example` to `.env.local` and set:
```
VITE_USE_MOCK=false
VITE_API_BASE=https://your-api.example.com/api/v1
```
The endpoints are listed at the top of `src/lib/api.js`. Call `setToken(...)` with the Supabase access token after sign-in. Enforce access with Row-Level Security on the server.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/namati-casework.git
git push -u origin main
```
Create the empty repository on github.com first.

## Deploy to Vercel
1. Go to vercel.com, choose **Add New > Project**, and import the GitHub repository.
2. Vercel detects Vite automatically. Build command `npm run build`, output directory `dist`.
3. Under **Environment Variables**, add `VITE_USE_MOCK` and `VITE_API_BASE` if you are connecting a backend.
4. Click **Deploy**. Every push to `main` redeploys.

## Before real client data
Encrypt data stored on the device, add an auto-lock, add a service worker for offline loading, and have the Kiswahili strings reviewed if you add them.
