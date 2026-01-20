# GitHub Setup Instructions

## 📦 Repository Status
✅ Git initialized  
✅ All files committed (46 files)  
✅ Ready to push to GitHub

## 🔗 Step 1: Create GitHub Repository

1. Go to: **https://github.com/new**
2. Configure:
   - **Repository name**: `CarBookingApp`
   - **Description**: "React Native car booking application with Redux Toolkit and CI/CD pipeline"
   - **Visibility**: Public (or Private)
   - ⚠️ **DO NOT** check any boxes (no README, .gitignore, or license)
3. Click **"Create repository"**

## 📤 Step 2: Push Code to GitHub

After creating the repository, run these commands in your terminal:

```bash
# Navigate to project
cd "/Users/pankajsingh/Documents/React Native/CarBookingApp"

# Add GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/CarBookingApp.git

# Verify remote is added
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🔐 Step 3: Configure GitHub Secrets (For CI/CD)

After pushing, configure secrets for automated builds:

### Navigate to Secrets
1. Go to your repository on GitHub
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **"New repository secret"**

### Required Secrets for Android Signed Builds

#### Generate Android Keystore First:
```bash
# Navigate to android/app
cd "/Users/pankajsingh/Documents/React Native/CarBookingApp/android/app"

# Generate keystore
keytool -genkey -v -keystore release.keystore \
  -alias car-booking-key \
  -keyalg RSA -keysize 2048 -validity 10000

# Convert to base64
base64 -i release.keystore -o keystore-base64.txt

# Display base64 (copy this)
cat keystore-base64.txt
```

#### Add These Secrets to GitHub:

| Secret Name | Value | Description |
|------------|-------|-------------|
| `ANDROID_KEYSTORE_BASE64` | Contents of `keystore-base64.txt` | Base64 encoded keystore |
| `KEYSTORE_PASSWORD` | Your keystore password | Password you entered |
| `KEY_PASSWORD` | Your key password | Key password you entered |
| `KEY_ALIAS` | `car-booking-key` | Key alias name |

### Optional Secrets (for iOS & Notifications)

| Secret Name | Description |
|------------|-------------|
| `APPLE_CERTIFICATE_BASE64` | iOS distribution certificate |
| `APPLE_CERT_PASSWORD` | Certificate password |
| `PROVISIONING_PROFILE_BASE64` | iOS provisioning profile |
| `APPSTORE_API_KEY_ID` | App Store Connect API key |
| `SLACK_WEBHOOK_URL` | Slack notifications webhook |

## ✅ Step 4: Verify CI/CD Pipeline

### Test CI Workflow
```bash
# Create a test branch
git checkout -b feature/test-pipeline

# Make a small change
echo "# Testing CI/CD" >> README.md

# Commit and push
git add README.md
git commit -m "test: verify CI pipeline"
git push origin feature/test-pipeline
```

Then create a Pull Request on GitHub to see the CI workflow run.

### Test CD Workflow (Deployment)
```bash
# Create and push a version tag
git checkout main
git tag v1.0.0
git push origin v1.0.0
```

This will trigger the deployment workflow.

## 🎯 Step 5: Enable GitHub Actions

1. Go to **Actions** tab in your repository
2. If prompted, click **"I understand my workflows, go ahead and enable them"**
3. You'll see 4 workflows:
   - ✅ CI (Continuous Integration)
   - ✅ CD (Continuous Deployment)
   - ✅ PR Check
   - ✅ Nightly Build

## 📊 Step 6: Configure Branch Protection (Optional but Recommended)

1. Go to **Settings** → **Branches**
2. Click **"Add rule"**
3. Configure:
   - **Branch name pattern**: `main`
   - ✅ Require pull request reviews
   - ✅ Require status checks to pass (select CI workflow)
   - ✅ Require branches to be up to date

## 🔔 Step 7: Set Up Dependabot (Auto-configured)

Dependabot is already configured via `.github/dependabot.yml`:
- ✅ Automatic dependency updates
- ✅ Security vulnerability alerts
- ✅ Weekly update schedule

## 📝 Quick Command Reference

```bash
# Check current status
git status

# Create new branch
git checkout -b feature/your-feature

# Stage changes
git add .

# Commit changes
git commit -m "feat: your feature description"

# Push to GitHub
git push origin feature/your-feature

# Create version tag
git tag v1.0.0
git push origin v1.0.0

# Pull latest changes
git pull origin main
```

## 🆘 Troubleshooting

### If you get authentication errors:
```bash
# Use Personal Access Token instead of password
# Generate at: https://github.com/settings/tokens
# Use token as password when prompted
```

### If remote already exists:
```bash
# Remove old remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YOUR_USERNAME/CarBookingApp.git
```

### If push is rejected:
```bash
# Force push (only for initial setup)
git push -u origin main --force
```

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [CI/CD Guide](.github/CICD_GUIDE.md)
- [Contributing Guidelines](.github/CONTRIBUTING.md)
- [Setup Guide](SETUP_GUIDE.md)

## ✨ What Happens After Push?

Once you push to GitHub:

1. **CI Workflow** runs automatically on every push/PR
2. **Dependabot** starts monitoring dependencies
3. **PR templates** are available for new PRs
4. **Issue templates** are available for bugs/features
5. **CD Workflow** triggers on version tags

---

**Need help?** Check the documentation or open an issue on GitHub!
