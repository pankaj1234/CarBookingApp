#!/bin/bash

# Quick GitHub Secrets Setup Script
# Run this to generate Android keystore and set up GitHub secrets

set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}   🔐 GitHub Secrets Setup for Car Booking App${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════${NC}"
echo ""

cd "/Users/pankajsingh/Documents/React Native/CarBookingApp"

# Step 1: Generate Android Keystore
echo -e "${YELLOW}📱 Step 1: Generate Android Keystore${NC}"
echo "-------------------------------------------"
echo ""

KEYSTORE_PATH="android/app/release.keystore"

if [ -f "$KEYSTORE_PATH" ]; then
    echo -e "${YELLOW}⚠️  Keystore already exists at $KEYSTORE_PATH${NC}"
    read -p "Do you want to generate a new one? (y/n): " regenerate
    if [ "$regenerate" != "y" ]; then
        echo "Using existing keystore..."
    else
        rm "$KEYSTORE_PATH"
    fi
fi

if [ ! -f "$KEYSTORE_PATH" ]; then
    echo "Creating new keystore..."
    echo ""
    
    # Set defaults
    KEY_ALIAS="car-booking-key"
    KEYSTORE_PASSWORD="CarBooking2026!"
    KEY_PASSWORD="CarBooking2026!"
    
    # Generate keystore
    keytool -genkey -v -keystore "$KEYSTORE_PATH" \
        -alias "$KEY_ALIAS" \
        -keyalg RSA \
        -keysize 2048 \
        -validity 10000 \
        -storepass "$KEYSTORE_PASSWORD" \
        -keypass "$KEY_PASSWORD" \
        -dname "CN=Car Booking App, OU=Mobile, O=CarBooking, L=City, S=State, C=US"
    
    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ Keystore generated successfully!${NC}"
        echo ""
        echo "Keystore details:"
        echo "  Path: $KEYSTORE_PATH"
        echo "  Alias: $KEY_ALIAS"
        echo "  Password: $KEYSTORE_PASSWORD"
        echo ""
    else
        echo -e "${YELLOW}❌ Failed to generate keystore${NC}"
        exit 1
    fi
else
    KEY_ALIAS="car-booking-key"
    echo -e "${GREEN}✅ Using existing keystore${NC}"
    echo ""
    read -p "Enter keystore password: " -s KEYSTORE_PASSWORD
    echo ""
    read -p "Enter key password: " -s KEY_PASSWORD
    echo ""
fi

# Step 2: Convert to Base64
echo ""
echo -e "${YELLOW}🔧 Step 2: Convert Keystore to Base64${NC}"
echo "-------------------------------------------"

KEYSTORE_BASE64=$(base64 -i "$KEYSTORE_PATH")
echo -e "${GREEN}✅ Keystore converted to Base64${NC}"

# Step 3: Set GitHub Secrets
echo ""
echo -e "${YELLOW}📤 Step 3: Set GitHub Secrets${NC}"
echo "-------------------------------------------"
echo ""

# Check if gh is authenticated
if ! gh auth status &> /dev/null; then
    echo -e "${YELLOW}❌ Not authenticated with GitHub CLI${NC}"
    echo "Run: gh auth login"
    exit 1
fi

echo "Setting secrets for repository: pankaj1234/CarBookingApp"
echo ""

# Set secrets
echo "$KEYSTORE_BASE64" | gh secret set ANDROID_KEYSTORE_BASE64
echo -e "${GREEN}✅ Set ANDROID_KEYSTORE_BASE64${NC}"

echo "$KEYSTORE_PASSWORD" | gh secret set KEYSTORE_PASSWORD
echo -e "${GREEN}✅ Set KEYSTORE_PASSWORD${NC}"

echo "$KEY_PASSWORD" | gh secret set KEY_PASSWORD
echo -e "${GREEN}✅ Set KEY_PASSWORD${NC}"

echo "$KEY_ALIAS" | gh secret set KEY_ALIAS
echo -e "${GREEN}✅ Set KEY_ALIAS${NC}"

echo ""
echo -e "${GREEN}════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}   ✅ GitHub Secrets Setup Complete!${NC}"
echo -e "${GREEN}════════════════════════════════════════════════════════${NC}"
echo ""

echo "Configured secrets:"
gh secret list

echo ""
echo -e "${BLUE}🚀 Next Steps:${NC}"
echo ""
echo "1. Test CI workflow:"
echo "   git checkout -b feature/test"
echo "   git push origin feature/test"
echo "   # Create a PR on GitHub"
echo ""
echo "2. Create a release:"
echo "   git tag v1.0.0"
echo "   git push origin v1.0.0"
echo ""
echo "3. View workflows:"
echo "   https://github.com/pankaj1234/CarBookingApp/actions"
echo ""
echo -e "${GREEN}Happy coding! 🚗✨${NC}"
