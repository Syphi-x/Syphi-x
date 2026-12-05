# Invitación Posada SPACONALEP

React + Vite + Tailwind CSS v4. Las confirmaciones se envían por correo con una función serverless (`api/rsvp.js`) y Resend.

## Local
```
npm install
npm run dev          # solo la página (el envío de correo no funciona aquí)
npx vercel dev       # página + función /api/rsvp (necesita .env)
```
Copia `.env.example` a `.env` y llena `RESEND_API_KEY` y `RSVP_TO`.

## Vercel
Framework Preset: Vite. Agrega las variables `RESEND_API_KEY` y `RSVP_TO` en Settings → Environment Variables y haz Redeploy.
