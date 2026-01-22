#!/bin/bash

# Match App - One-Click APK Deploy Script
# This script automates the build and deployment process

set -e

echo "======================================"
echo "  Match App - APK Build & Deploy"
echo "======================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Step 1: Build Next.js app
echo -e "${YELLOW}Step 1: Building Next.js application...${NC}"
npm run build
echo -e "${GREEN}✓ Build complete${NC}"
echo ""

# Step 2: Check for Capacitor
echo -e "${YELLOW}Step 2: Checking Capacitor installation...${NC}"
if ! command -v cap &> /dev/null; then
    echo "Installing Capacitor CLI..."
    npm install -g @capacitor/cli
fi
echo -e "${GREEN}✓ Capacitor ready${NC}"
echo ""

# Step 3: Check for Android
echo -e "${YELLOW}Step 3: Checking for android folder...${NC}"
if [ ! -d "android" ]; then
    echo "Adding Android platform..."
    npm install @capacitor/android
    npx cap add android
fi
echo -e "${GREEN}✓ Android platform ready${NC}"
echo ""

# Step 4: Copy web files
echo -e "${YELLOW}Step 4: Copying web files to native project...${NC}"
npx cap copy
echo -e "${GREEN}✓ Files copied${NC}"
echo ""

# Step 5: Sync platforms
echo -e "${YELLOW}Step 5: Syncing dependencies...${NC}"
npx cap sync
echo -e "${GREEN}✓ Sync complete${NC}"
echo ""

# Step 6: Instructions
echo -e "${YELLOW}Step 6: Opening Android Studio...${NC}"
echo ""
echo "Android Studio will open now."
echo "Follow these steps:"
echo "1. Wait for Android Studio to load"
echo "2. Click: Build → Build Bundle(s) / APK(s) → Build APK(s)"
echo "3. Wait for the build to complete (5-10 minutes)"
echo "4. Find your APK at: android/app/release/app-release.apk"
echo "5. Transfer to your phone and install"
echo ""
echo -e "${GREEN}Build preparation complete!${NC}"
echo ""

# Open Android Studio
npx cap open android

echo ""
echo "======================================"
echo "Need help?"
echo "Read: APK_BUILD_INSTRUCTIONS.md"
echo "======================================"
