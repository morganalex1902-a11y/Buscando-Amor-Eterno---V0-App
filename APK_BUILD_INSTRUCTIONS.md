# Match App - APK Build Instructions

## Option 1: Easy Method (Recommended) - Vercel to APK via Capacitor

### Step 1: Deploy to Vercel (2 minutes)
```bash
# Install v0 code locally
npm install

# Start dev server to test
npm run dev

# Push to GitHub (if not already)
git add .
git commit -m "Add Match app with lounge and calling"
git push origin main

# Go to vercel.com
# Click "New Project"
# Import your GitHub repository
# Click "Deploy"
# Wait for green checkmark
# Copy the deployment URL (e.g., https://match-app.vercel.app)
```

### Step 2: Convert to APK using Capacitor

```bash
# Install Capacitor CLI globally
npm install -g @capacitor/cli

# Initialize Capacitor
npx cap init "Match" "com.match.app"

# Install Android platform
npm install @capacitor/android
npx cap add android

# Update capacitor config with your Vercel URL
# Edit capacitor.config.ts and set:
# server: { url: "https://your-vercel-url.vercel.app", cleartext: true }

# Copy web build
npm run build
npx cap copy

# Open Android Studio
npx cap open android
```

### Step 3: Build APK in Android Studio

1. Open Android Studio with the android folder
2. Go to: Build → Build Bundle(s) / APK(s) → Build APK(s)
3. Wait for build to complete
4. Find APK at: `android/app/release/app-release.apk`
5. Transfer to phone and install

---

## Option 2: Docker Method (Standalone)

If you want a completely self-contained APK:

```bash
# Pull Android build image
docker pull node:18

# Build Next.js app
npm run build

# Create Dockerfile
cat > Dockerfile << 'EOF'
FROM mcr.microsoft.com/windows/servercore:ltsc2019
# (Complex setup - not recommended)
EOF

# Use Capacitor method instead (Option 1)
```

---

## Option 3: Web PWA to APK (Simplest)

Convert the web app to installable APK without native code:

```bash
# Already configured in the project!
# Go to http://localhost:3000 on Android phone
# Menu → Add to Home Screen → Creates app icon
# Or use: https://www.pwabuilder.com
# Upload your Vercel URL
# Download APK directly
```

### Using PWA Builder:
1. Go to https://www.pwabuilder.com
2. Enter your Vercel URL (e.g., https://match-app.vercel.app)
3. Click "Start" → "Build My PWA"
4. Download → Android Package
5. Transfer to phone and install

---

## Option 4: Manual Build (Advanced)

```bash
# Using React Native (if needed)
npx react-native-cli@latest init MatchApp --template

# Then copy components and rebuild
# (Not recommended - Capacitor is easier)
```

---

## Quickest Path (Recommended)

**5 minutes:**
1. npm run build
2. Deploy to Vercel (connect GitHub)
3. Get URL (e.g., https://match-app.vercel.app)

**15 minutes:**
4. Use PWA Builder → Upload URL → Download APK

**Total: 20 minutes to APK!**

---

## Testing the APK

```bash
# Connect Android phone via USB with debugging enabled
# Or use Android emulator

# Transfer APK to phone
adb install app-release.apk

# Test the app:
# - Login with: demo@email.com / password
# - Test Discovery page
# - Test Chat with audio/video calls
# - Test Singles Lounge group chat
# - Share with client!
```

---

## File Sizes

- Web build: ~2-3 MB
- APK: ~50-80 MB
- After installation: ~100-150 MB

---

## Troubleshooting

### APK won't install
- Check: Settings → Security → Unknown Sources (enabled)
- Reinstall: `adb uninstall com.match.app`

### Blank screen
- Check: Vercel URL is correct in capacitor.config.ts
- Check internet connection
- Hard refresh in app

### Lounge chat not updating
- Fixed! Messages auto-scroll now
- Check browser console for errors

### Calling buttons not working
- Demo only - shows mock call interface
- Real implementation would need WebRTC/Twilio

---

## Production Deployment

For production (Play Store):

1. Generate signing key:
   ```bash
   keytool -genkey -v -keystore match-key.keystore -keyalg RSA -keysize 2048 -validity 10000
   ```

2. Sign APK:
   ```bash
   jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
     -keystore match-key.keystore app-release-unsigned.apk alias_name
   ```

3. Upload to Play Store Console

---

## Support Files

- `manifest.json` - PWA configuration
- `capacitor.config.ts` - Capacitor settings
- `next.config.mjs` - Next.js optimization
- `public/` - All assets (rose-logo.png)

Ready to deploy! Use Option 3 (PWA Builder) for fastest APK build.
