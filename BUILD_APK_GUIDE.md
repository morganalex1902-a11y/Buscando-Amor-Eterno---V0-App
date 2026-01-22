# Match Dating App - APK Build Guide

## Overview
This is a Next.js web application built with React and TypeScript. To deploy this as a mobile APK, you have several options:

## Option 1: Web-to-APK (Recommended for Quick Demo)

### Using Capacitor + Ionic (Best for Web Apps)

1. **Install Capacitor CLI:**
   ```bash
   npm install -g @capacitor/cli
   ```

2. **Build the Next.js app for production:**
   ```bash
   npm run build
   ```

3. **Initialize Capacitor:**
   ```bash
   npx cap init Match com.match.dating
   ```

4. **Add Android platform:**
   ```bash
   npx cap add android
   ```

5. **Copy web assets:**
   ```bash
   npx cap copy
   ```

6. **Open Android Studio:**
   ```bash
   npx cap open android
   ```

7. **In Android Studio:**
   - Wait for Gradle sync to complete
   - Select "Build" → "Build Bundle(s) / APK(s)" → "Build APK(s)"
   - The APK will be generated in `android/app/release/` or `android/app/debug/`

---

## Option 2: Using Flutter Web (Advanced)

If you want a native feel, convert this web app to Flutter and build an APK:

1. Install Flutter SDK
2. Create Flutter web project
3. Integrate Match app components
4. Build APK: `flutter build apk`

---

## Option 3: Export as Progressive Web App (PWA)

Users can install directly to their Android home screen:

1. The app already has mobile optimization
2. Share the deployed URL
3. Users can "Add to Home Screen" on Android Chrome
4. Functions like a native app

---

## Current Features Included

✅ **Authentication System**
- Splash screen
- Login/Signup with validation
- Password recovery
- OTP verification

✅ **Main Features**
- Discovery/Browsing user profiles
- Matches display
- 1-on-1 Messaging
- Video & Audio Calling
- Singles Lounge (group chat with 5+ online users)
- User profiles & settings

✅ **Mobile Optimization**
- Responsive design (mobile-first)
- Touch-friendly UI
- Bottom navigation
- Optimized performance

---

## Deployment Options

### For Web (Recommended for Client Demo)
1. **Vercel (One-click):**
   - Push to GitHub
   - Import project to Vercel
   - Deploy instantly
   - Share live URL

2. **Firebase Hosting:**
   ```bash
   npm run build
   firebase deploy
   ```

3. **Netlify:**
   - Connect GitHub repo
   - Auto-deploy on push

### For APK
- Use **Capacitor** (easiest for web apps)
- Use **React Native** (if rebuilding from scratch)
- Use **Expo** (quick mobile development)

---

## Quick Start for Demo

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build && npm start
   ```

4. **Test on mobile browser:**
   - Open on Android/iPhone in Chrome/Safari
   - App is fully responsive

---

## System Requirements

- Node.js 16+ 
- npm or yarn
- For APK: Android Studio (for Capacitor method)
- For React Native APK: Java SDK + Android SDK

---

## Troubleshooting

**Problem:** App looks small on mobile
- Already handled with viewport meta tags

**Problem:** Videos/Audio calls not working on web
- Mock implementation shown for demo
- Real calls require WebRTC (Socket.io, Twilio, or Jitsi)

**Problem:** APK size too large
- Remove unused dependencies
- Use code splitting
- Compress assets

---

## Next Steps for Production

1. **Add Backend:**
   - Real authentication (Firebase Auth, Auth0)
   - Database (Supabase, Firebase Firestore)
   - Real-time messaging (Socket.io, Firebase)

2. **Implement Real Calling:**
   - Agora.io
   - Twilio
   - Jitsi Meet
   - Daily.co

3. **Setup Payments:**
   - Stripe
   - Razorpay

4. **Analytics & Monitoring:**
   - Firebase Analytics
   - Sentry for error tracking

---

## Contact & Support

For issues or questions about deployment, refer to:
- Next.js: https://nextjs.org/docs
- Capacitor: https://capacitorjs.com/docs
- Android: https://developer.android.com/

---

**Note:** This guide is for development and demo purposes. For production deployment with real features (payments, real-time messaging, calling), additional backend setup is required.
