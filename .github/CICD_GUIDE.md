# CI/CD Pipeline Documentation

This document explains the CI/CD setup for the Car Booking App using GitHub Actions.

## 📋 Overview

The project uses GitHub Actions for automated testing, building, and deployment. We have four main workflows:

1. **CI (Continuous Integration)** - Automated testing and building
2. **CD (Continuous Deployment)** - Automated deployment to stores
3. **PR Check** - Pull request validation
4. **Nightly Build** - Daily automated builds

---

## 🔄 Workflows

### 1. CI Workflow (`ci.yml`)

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`

**Jobs:**

#### a) Lint & Test
- Runs ESLint for code quality
- Executes unit tests with coverage
- Uploads coverage to Codecov

#### b) Build Android
- Builds release APK for Android
- Uploads APK as artifact (30-day retention)

#### c) Build iOS
- Builds iOS app on macOS runner
- Creates IPA file
- Uploads as artifact (30-day retention)

#### d) Code Quality
- TypeScript type checking
- Security vulnerability scan

**Status Badge:**
```markdown
[![CI](https://github.com/YOUR_USERNAME/CarBookingApp/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/CarBookingApp/actions/workflows/ci.yml)
```

---

### 2. CD Workflow (`cd.yml`)

**Triggers:**
- Push tags matching `v*.*.*` (e.g., v1.0.0)
- Manual workflow dispatch

**Jobs:**

#### a) Create GitHub Release
- Creates a new GitHub release
- Generates release notes
- Provides download links

#### b) Deploy Android
- Builds signed APK and AAB
- Uploads to GitHub Release
- Optionally deploys to Google Play Store (internal testing)

#### c) Deploy iOS
- Builds signed IPA
- Uploads to GitHub Release
- Optionally uploads to TestFlight

#### d) Notify
- Sends deployment notifications to Slack/Discord

**How to Deploy:**

```bash
# Create and push a new version tag
git tag v1.0.0
git push origin v1.0.0

# Or trigger manually from GitHub Actions UI
```

---

### 3. PR Check Workflow (`pr-check.yml`)

**Triggers:**
- Pull request opened, synchronized, or reopened

**Jobs:**

#### a) Validate PR
- Checks package-lock.json for changes
- Runs linters and type checking
- Executes tests with coverage
- Comments coverage report on PR

#### b) Security Scan
- Runs npm audit
- Optional Snyk security scanning

#### c) Code Quality
- Prettier formatting check
- Checks for console.log statements
- Lists TODO/FIXME comments

---

### 4. Nightly Build Workflow (`nightly.yml`)

**Triggers:**
- Scheduled daily at 2 AM UTC
- Manual workflow dispatch

**Jobs:**
- Runs full test suite
- Builds debug APK
- Uploads nightly build artifact
- Sends notification on failure

---

## 🔐 Required Secrets

To enable full CI/CD functionality, add these secrets in GitHub repository settings:

### Required for All Workflows
None - basic CI works without secrets

### Optional for Enhanced Features

#### Android Deployment
- `ANDROID_KEYSTORE_BASE64` - Base64 encoded keystore file
- `KEYSTORE_PASSWORD` - Keystore password
- `KEY_PASSWORD` - Key password
- `KEY_ALIAS` - Key alias
- `PLAY_STORE_JSON_KEY` - Google Play Service Account JSON

#### iOS Deployment
- `IOS_CERTIFICATE_BASE64` - Base64 encoded P12 certificate
- `IOS_CERTIFICATE_PASSWORD` - Certificate password
- `IOS_PROVISION_PROFILE_BASE64` - Base64 encoded provisioning profile
- `APP_STORE_CONNECT_API_KEY` - App Store Connect API Key
- `APP_STORE_CONNECT_ISSUER_ID` - App Store Connect Issuer ID

#### Notifications
- `SLACK_WEBHOOK_URL` - Slack webhook for notifications

#### Security Scanning
- `SNYK_TOKEN` - Snyk API token for security scanning

---

## 📝 Setting Up Secrets

### 1. Generate Android Keystore

```bash
# Generate keystore
keytool -genkey -v -keystore release.keystore -alias my-key-alias \
  -keyalg RSA -keysize 2048 -validity 10000

# Convert to base64
base64 release.keystore > keystore.base64.txt
```

### 2. Encode iOS Certificates

```bash
# Encode certificate
base64 -i certificate.p12 > certificate.base64.txt

# Encode provisioning profile
base64 -i profile.mobileprovision > profile.base64.txt
```

### 3. Add Secrets to GitHub

1. Go to repository **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Add each secret with its corresponding value

---

## 🚀 Usage Guide

### Running CI on Every Commit

```bash
# Commit and push your changes
git add .
git commit -m "Add new feature"
git push origin develop

# CI workflow will automatically run
```

### Creating a Release

```bash
# 1. Update version in package.json
npm version patch  # or minor, major

# 2. Create and push tag
git push origin main --tags

# 3. CD workflow will automatically:
#    - Create GitHub release
#    - Build and upload APK/AAB
#    - Build and upload IPA
#    - Deploy to stores (if configured)
```

### Manual Deployment

1. Go to **Actions** tab in GitHub
2. Select **CD - Deploy to Stores** workflow
3. Click **Run workflow**
4. Enter version number
5. Click **Run workflow**

---

## 📊 Monitoring

### View Workflow Status

- Navigate to the **Actions** tab in your repository
- Click on any workflow to see its runs
- View logs for each job and step

### Download Artifacts

1. Go to workflow run page
2. Scroll to **Artifacts** section
3. Download APK/IPA files

### Check Coverage

- Coverage reports are uploaded to Codecov
- View coverage trends and reports at codecov.io

---

## 🔧 Customization

### Modify Build Configurations

Edit workflow files in `.github/workflows/`:

```yaml
# Example: Change Node version
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'  # Change to desired version
```

### Add Custom Jobs

```yaml
custom-job:
  name: My Custom Job
  runs-on: ubuntu-latest
  steps:
    - name: Checkout
      uses: actions/checkout@v4
    
    - name: Run custom script
      run: npm run my-script
```

### Modify Triggers

```yaml
on:
  push:
    branches: [main, develop, staging]  # Add more branches
  schedule:
    - cron: '0 0 * * 0'  # Run weekly on Sunday
```

---

## 🐛 Troubleshooting

### Build Failures

**Issue:** Android build fails
**Solution:** Check Gradle logs, ensure SDK versions match

**Issue:** iOS build fails
**Solution:** Verify CocoaPods installation, check Xcode version

### Secret Issues

**Issue:** "Secret not found" error
**Solution:** Verify secret name matches exactly in workflow file

**Issue:** Base64 decoding fails
**Solution:** Ensure no line breaks in base64 string

### Artifact Upload Fails

**Issue:** APK/IPA not found
**Solution:** Check build output path in workflow

---

## 📈 Best Practices

1. **Branch Protection**
   - Require CI to pass before merging
   - Enable status checks
   - Require pull request reviews

2. **Version Management**
   - Use semantic versioning (semver)
   - Tag releases properly
   - Update version in package.json

3. **Security**
   - Never commit secrets to repository
   - Rotate secrets regularly
   - Use encrypted secrets

4. **Testing**
   - Write comprehensive tests
   - Maintain high coverage (>80%)
   - Test on actual devices

5. **Monitoring**
   - Check workflow runs regularly
   - Set up failure notifications
   - Review security scan results

---

## 🔗 Useful Links

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [React Native CI/CD Guide](https://reactnative.dev/docs/publishing-to-app-store)
- [Android App Signing](https://developer.android.com/studio/publish/app-signing)
- [iOS Code Signing](https://developer.apple.com/support/code-signing/)

---

## 📞 Support

For issues with CI/CD:
1. Check workflow logs for errors
2. Review this documentation
3. Check GitHub Actions status page
4. Open an issue in the repository

---

**Last Updated:** January 2026
