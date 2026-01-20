#!/bin/bash

# CI/CD Setup Script for Car Booking App
# This script helps you set up the necessary files and secrets for CI/CD

set -e

echo "🚀 Car Booking App - CI/CD Setup"
echo "================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check if we're in the project root
if [ ! -f "package.json" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

print_success "Found package.json"

# Check if .github/workflows exists
if [ ! -d ".github/workflows" ]; then
    print_error ".github/workflows directory not found"
    exit 1
fi

print_success "Found GitHub Actions workflows"

# Generate Android keystore (if needed)
echo ""
echo "📱 Android Keystore Setup"
echo "------------------------"
read -p "Do you want to generate a new Android keystore? (y/n): " generate_keystore

if [ "$generate_keystore" = "y" ]; then
    echo ""
    echo "Enter keystore details:"
    read -p "Key alias (default: my-key-alias): " KEY_ALIAS
    KEY_ALIAS=${KEY_ALIAS:-my-key-alias}
    
    read -sp "Keystore password: " KEYSTORE_PASSWORD
    echo ""
    read -sp "Key password: " KEY_PASSWORD
    echo ""
    
    # Generate keystore
    keytool -genkey -v -keystore android/app/release.keystore \
        -alias "$KEY_ALIAS" \
        -keyalg RSA -keysize 2048 -validity 10000 \
        -storepass "$KEYSTORE_PASSWORD" \
        -keypass "$KEY_PASSWORD"
    
    if [ $? -eq 0 ]; then
        print_success "Keystore generated successfully at android/app/release.keystore"
        
        # Convert to base64
        base64 android/app/release.keystore > keystore.base64.txt
        print_success "Base64 encoded keystore saved to keystore.base64.txt"
        
        echo ""
        print_warning "Add these secrets to GitHub:"
        echo "  ANDROID_KEYSTORE_BASE64: (contents of keystore.base64.txt)"
        echo "  KEYSTORE_PASSWORD: $KEYSTORE_PASSWORD"
        echo "  KEY_PASSWORD: $KEY_PASSWORD"
        echo "  KEY_ALIAS: $KEY_ALIAS"
        
        # Clean up sensitive file
        rm keystore.base64.txt
    else
        print_error "Failed to generate keystore"
    fi
fi

# Create .gitignore entries for CI/CD
echo ""
echo "📝 Updating .gitignore"
echo "---------------------"

if [ -f ".gitignore" ]; then
    if ! grep -q "# CI/CD" .gitignore; then
        cat >> .gitignore << EOF

# CI/CD
*.keystore
*.jks
*.p12
*.mobileprovision
keystore.properties
release.keystore
*.base64.txt
fastlane/report.xml
fastlane/Preview.html
fastlane/screenshots
fastlane/test_output
EOF
        print_success "Updated .gitignore with CI/CD entries"
    else
        print_warning ".gitignore already contains CI/CD entries"
    fi
else
    print_warning ".gitignore not found"
fi

# Check for required Node.js version
echo ""
echo "🔍 Checking Node.js version"
echo "---------------------------"
NODE_VERSION=$(node -v)
print_success "Node.js version: $NODE_VERSION"

if [ ! -f ".nvmrc" ]; then
    echo "18" > .nvmrc
    print_success "Created .nvmrc file with Node.js 18"
fi

# Test if workflows are valid
echo ""
echo "🧪 Validating GitHub Actions workflows"
echo "--------------------------------------"

WORKFLOWS=(".github/workflows/ci.yml" ".github/workflows/cd.yml" ".github/workflows/pr-check.yml" ".github/workflows/nightly.yml")

for workflow in "${WORKFLOWS[@]}"; do
    if [ -f "$workflow" ]; then
        print_success "Found: $workflow"
    else
        print_error "Missing: $workflow"
    fi
done

# GitHub CLI check
echo ""
echo "🔧 GitHub CLI Setup"
echo "-------------------"

if command -v gh &> /dev/null; then
    print_success "GitHub CLI is installed"
    
    read -p "Do you want to set up GitHub secrets now? (y/n): " setup_secrets
    
    if [ "$setup_secrets" = "y" ]; then
        echo ""
        echo "Setting up GitHub secrets..."
        echo "You can add secrets manually with:"
        echo "  gh secret set SECRET_NAME"
        echo ""
        print_warning "Please refer to .github/CICD_GUIDE.md for required secrets"
    fi
else
    print_warning "GitHub CLI not found. Install with: brew install gh"
    print_warning "You'll need to add secrets manually via GitHub web interface"
fi

# Summary
echo ""
echo "✅ Setup Summary"
echo "================"
echo ""
echo "Next steps:"
echo "1. Commit and push the CI/CD configuration:"
echo "   git add .github/"
echo "   git commit -m \"Add CI/CD workflows\""
echo "   git push origin main"
echo ""
echo "2. Add required secrets to GitHub:"
echo "   Repository Settings → Secrets and variables → Actions"
echo ""
echo "3. Review the CI/CD guide:"
echo "   .github/CICD_GUIDE.md"
echo ""
echo "4. Test the CI workflow:"
echo "   Create a pull request or push to main/develop"
echo ""
echo "5. Create a release:"
echo "   git tag v1.0.0"
echo "   git push origin v1.0.0"
echo ""
print_success "CI/CD setup complete! 🎉"
