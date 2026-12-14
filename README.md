# MyLove 💕 (Kaju & Santosh)

A personal long-distance relationship companion project featuring both a **Progressive Web App (PWA)** prototype and a **React Native / Expo Android mobile app** (`MyLoveApp/`) with periodic romantic notifications, love notes, virtual hugs & kisses, mood sharing, a shared memory gallery, and AI-assisted couple art generation.

> **Disclaimer:** This is an experimental and educational learning project, not intended for misuse.

---

## ✨ Features

- **Periodic & Scheduled Notifications**: Good Morning, Good Night, "Thinking of You", and daily love quote notifications (plus custom native Android notification styling in `MyLoveApp/modules/custom-notifier`).
- **Love Notes & Daily Quotes**: Curated and custom love notes with instant popups.
- **Virtual Hugs & Kisses**: Interactive haptic & animated hug/kiss triggers with two-way partner sync via Firebase.
- **Mood Sharing**: Share current feelings with each other in real time.
- **Photo Gallery & AI Couple Art**: Upload photos and generate cute couple illustrations using Pollinations AI / OpenAI (configured via environment variables).
- **Soft Pink & Pastel Aesthetic**: Hearts, cherry blossoms, countdowns, and glassmorphic UI.

---

## 📁 Project Structure

```text
My_Love/
├── index.html          # PWA entry point
├── style.css           # Pastel theme & animations for the PWA
├── app.js              # PWA state, notifications, gallery & interactions
├── sw.js               # Service Worker for offline caching & notifications
├── manifest.json       # Web App Manifest
├── images/             # Curated romantic illustrations for the PWA
└── MyLoveApp/          # React Native / Expo Android mobile app
    ├── App.js          # App entry & bottom-tab navigation
    ├── src/
    │   ├── config/     # API & Firebase configuration (reads from .env)
    │   ├── constants/  # Theme colors & preset quotes/notes
    │   ├── screens/    # Home, Notes, Gallery, AiPhoto, Love, Mood screens
    │   └── services/   # Notifications, Firebase sync, AI photo & DB helpers
    ├── modules/        # Custom native Android notification module
    ├── assets/         # App icons, splash & notification images
    └── .env.example    # Template for required environment variables
```

---

## 🚀 Local Setup

### 1. Progressive Web App (Root)

Serve the root directory with any static HTTP server (required for Service Worker registration):

```bash
npx serve .
```

Then open the local URL in your browser.

### 2. Mobile App (`MyLoveApp/`)

1. Navigate to the Expo app directory:
   ```bash
   cd MyLoveApp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables by copying the template:
   ```bash
   cp .env.example .env
   ```
   Fill in your own API keys (`EXPO_PUBLIC_POLLINATIONS_API_KEY`, optional `EXPO_PUBLIC_OPENAI_API_KEY`, and Firebase keys) in `.env`. Never commit `.env` to version control.
4. Start the development server or build for Android:
   ```bash
   npm start
   # or for native Android build:
   npm run android
   ```

---

## 📝 License & Notice

This repository is an **experimental and educational learning project**, built to explore Progressive Web Apps, Expo/React Native notifications, native Android modules, and cloud sync. It is **not intended for misuse**.
