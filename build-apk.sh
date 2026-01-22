#!/bin/bash

# Match Dating App - APK Build Script
# This script automates the process of building an APK using Capacitor

set -e

echo "=========================================="
echo "Match Dating App - APK Build Script"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "ERROR: npm is not installed."
    exit 1
fi

echo "✓ Node.js and npm found"
echo ""

# Step 1: Install dependencies
echo "Step 1: Installing dependencies..."
npm install
echo "✓ Dependencies installed"
echo ""

# Step 2: Build Next.js project
echo "Step 2: Building Next.js project for production..."
npm run build
echo "✓ Next.js build complete"
echo ""

# Step 3: Export as static site (for Capacitor)
echo "Step 3: Exporting as static site..."
if [ ! -d "out" ]; then
    mkdir out
fi
# Copy the .next/static and public to out folder for Capacitor
cp -r .next/static out/ 2>/dev/null || true
cp -r public/* out/ 2>/dev/null || true
echo "✓ Static export ready"
echo ""

# Step 4: Check if Capacitor is installed
if ! command -v cap &> /dev/null; then
    echo "Step 4: Installing Capacitor CLI globally..."
    npm install -g @capacitor/cli
    echo "✓ Capacitor CLI installed"
else
    echo "✓ Capacitor CLI already installed"
fi
echo ""

# Step 5: Initialize Capacitor (if not already done)
if [ ! -f "capacitor.config.ts" ]; then
    echo "Step 5: Initializing Capacitor..."
    npx cap init Match com.match.dating
    echo "✓ Capacitor initialized"
else
    echo "✓ Capacitor already initialized"
fi
echo ""

# Step 6: Add Android platform
echo "Step 6: Adding Android platform..."
if [ ! -d "android" ]; then
    npx cap add android
    echo "✓ Android platform added"
else
    echo "✓ Android platform already exists"
fi
echo ""

# Step 7: Copy web assets to Android
echo "Step 7: Copying web assets to Android..."
npx cap copy android
echo "✓ Web assets copied"
echo ""

echo "=========================================="
echo "APK Build Ready!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Install Android Studio from: https://developer.android.com/studio"
echo "2. Open the Android project: npx cap open android"
echo "3. In Android Studio, go to Build > Build Bundle(s) / APK(s) > Build APK(s)"
echo "4. The APK will be generated in: android/app/debug/ or android/app/release/"
echo ""
echo "Optional: For signing and release APK:"
echo "   - Follow Google's guide: https://developer.android.com/studio/publish/app-signing"
echo ""
echo "=========================================="
