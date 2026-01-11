# Git & GitHub Setup Guide

## Current Status

Your repository is connected to GitHub:
- Remote: `https://github.com/DanDebugger/finchain.git`
- Branch: `main`

## Add and Commit Files

### Step 1: Add All Files

```bash
git add .
```

### Step 2: Commit

```bash
git commit -m "Initial commit: FinChain blockchain finance application

- React + TypeScript frontend
- PHP backend API
- Motoko smart contracts
- Complete authentication system
- Wallet management
- Transaction handling
- Balance tracking"
```

### Step 3: Push to GitHub

```bash
git push origin main
```

## Quick Commands

```bash
# Add all files
git add .

# Check what will be committed
git status

# Commit
git commit -m "Your commit message"

# Push to GitHub
git push origin main
```

## What Will Be Committed

✅ All source code (src/)
✅ Backend API (backend/)
✅ Smart contracts (smart-contracts/)
✅ Configuration files
✅ Documentation

❌ Will NOT commit:
- node_modules/ (in .gitignore)
- .env files (in .gitignore)
- .dfx/ build files (in .gitignore)
- dist/ build output (in .gitignore)

## Verify After Push

1. Go to: https://github.com/DanDebugger/finchain
2. Check that all files are visible
3. Verify folder structure
