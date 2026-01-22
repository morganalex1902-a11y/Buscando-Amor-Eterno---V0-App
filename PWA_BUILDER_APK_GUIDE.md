# Build APK Using PWA Builder - Complete Guide

## What is PWA Builder?

PWA Builder is a free, Microsoft-hosted tool that converts Progressive Web Apps (PWAs) into native mobile apps (APK for Android, MSIX for Windows, etc.). It's the easiest way to create a mobile APK from your web app.

**Advantages:**
- ✅ Completely free
- ✅ No Android Studio installation needed
- ✅ Creates professional APK in minutes
- ✅ Works from any computer
- ✅ Automatic icon and manifest handling

## Prerequisites

Before you start, you need:
1. Your app deployed to a public URL (Vercel is perfect)
2. A Google Chrome browser
3. Internet connection

## Step 1: Deploy Your App to Vercel (5 minutes)

This is the fastest way to get a live URL:

### Option A: If you have GitHub account
```bash
# 1. Push your code to GitHub
git init
git add .
git commit -m "Initial commit"
git push origin main

# 2. Go to https://vercel.com/new
# 3. Click "Import Git Repository"
# 4. Select your repository
# 5. Click "Deploy"
# 6. Get your live URL (something like https://match-app.vercel.app)
```

### Option B: Without GitHub
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts and get your live URL
```

## Step 2: Build Your App for Production (2 minutes)

```bash
# Build the Next.js app
npm run build

# The build output is ready for deployment
```

## Step 3: Create APK via PWA Builder (10 minutes)

### Step-by-Step Instructions:

**1. Go to PWA Builder**
   - Open: https://www.pwabuilder.com
   - Click "Start" or "Get Started"

**2. Enter Your App URL**
   - In the input field, paste your Vercel URL
   - Example: `https://match-app.vercel.app`
   - Click "Start"
   - Wait for it to scan your app (30-60 seconds)

**3. Review Your App Information**
   - PWA Builder will automatically detect:
     - App name: "Match - Dating App"
     - App description
     - Icons
     - Colors
   - Everything should look correct
   - Click "Next" or "Continue"

**4. Generate APK**
   - Navigate to "Package" tab
   - Select "Android" → "Generate"
   - Choose "APK" (not App Bundle for phones)
   - A window may ask for signing configuration:
     - Click "Use default signing certificate"
     - Or fill in your own if you have one
   - Click "Generate"

**5. Download Your APK**
   - Wait for the APK to generate (2-3 minutes)
   - Click "Download"
   - Your file will be named something like: `match-windows-release-signed.apk`
   - Save it to your computer

**6. Transfer to Phone**
   - Connect your Android phone to your computer
   - Copy the APK file to your phone's Downloads folder
   - Or email it to yourself and download on phone
   - On your phone: Settings → Apps → Install Unknown Apps → Enable
   - Open file manager, go to Downloads
   - Tap the APK file
   - Install when prompted

## Complete Visual Walkthrough

```
1. VISIT → https://www.pwabuilder.com

2. PASTE URL → https://your-vercel-url.vercel.app

3. VERIFY APP INFO → Check manifest data looks correct

4. CLICK → "Package"

5. SELECT → Android → Generate

6. CHOOSE → APK (not App Bundle)

7. CLICK → "Use default signing certificate"

8. DOWNLOAD → Get your APK file

9. INSTALL → Transfer to Android phone and install
```

## Troubleshooting

### Issue: "App not detected as PWA"
**Solution:**
- Make sure your app is deployed on HTTPS (Vercel provides this)
- Your manifest.json is at `/public/manifest.json` ✓
- Your app has proper icons ✓
- These are all already configured in your app!

### Issue: "Download keeps failing"
**Solution:**
- Try a different browser (Chrome or Edge recommended)
- Clear browser cache: Ctrl+Shift+Delete
- Wait a few minutes and try again
- Try PWA Builder on a different device

### Issue: "APK won't install on phone"
**Solution:**
- Go to Settings → Apps → Install Unknown Apps
- Enable your file manager or browser
- Make sure your phone has enough storage
- Try installing from a different location

### Issue: "Icons look wrong"
**Solution:**
- PWA Builder will auto-generate from your manifest
- Our app has perfect icons configured already
- If they still look odd, regenerate a new APK

## Testing Your APK

Once installed on your phone:

1. **Test All Features**
   - Launch the app
   - Try logging in (use: demo@email.com / password)
   - Navigate all tabs (Discover, Matches, Chat, Lounge, Account)
   - Test video/audio call buttons
   - Test group chat messaging

2. **Test Performance**
   - Offline functionality works
   - Images load smoothly
   - Navigation is instant
   - All buttons respond immediately

3. **Uninstall & Reinstall**
   - Long press app icon → Uninstall
   - Reinstall to verify APK works fresh
   - Confirm app data persists

## Advanced: Custom Signing Certificate

If you want to publish on Google Play Store, you need a signing certificate:

```bash
# Generate signing key
keytool -genkey -v -keystore match-key.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias match-key

# Use this when building on PWA Builder
# Upload match-key.keystore when prompted
```

## Next Steps

1. **Test the APK on multiple phones** to ensure compatibility
2. **Share with your client** via email or cloud storage
3. **Get feedback** on features and UI
4. **Iterate** - make changes, rebuild easily!
5. **Publish on Play Store** when ready (optional)

## Quick Command Reference

```bash
# Deploy to Vercel
vercel

# Local testing
npm run dev

# Production build
npm run build

# All ready! Go to pwabuilder.com
```

## What's Included in Your APK

Your Match app includes:
- ✅ Complete authentication system
- ✅ User discovery with profiles
- ✅ Matches management
- ✅ One-on-one chat with video/audio calls
- ✅ Singles Lounge group chat
- ✅ User accounts & settings
- ✅ Hot pink professional branding
- ✅ Mobile-optimized UI
- ✅ Smooth animations
- ✅ Offline support (partial)

## Support

If you encounter issues:
1. Check PWA Builder help: https://docs.pwabuilder.com
2. Check your deployment: Verify Vercel deployment is live
3. Clear cache and try again in incognito mode
4. Contact PWA Builder support at https://github.com/pwa-builder/pwabuilder

---

**Your APK is ready to build! Head to https://www.pwabuilder.com and follow the steps above.**

Questions? Check FINAL_CHECKLIST.md for testing guides!
