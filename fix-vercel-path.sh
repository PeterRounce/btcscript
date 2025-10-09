#!/bin/bash

# Quick fix for Vercel CLI path
# This adds npm global bin to your PATH

echo "🔧 Setting up Vercel CLI..."

# Add to PATH for current session
export PATH="/home/user/.npm-global/bin:$PATH"

# Add to .zshrc for future sessions
if ! grep -q ".npm-global/bin" ~/.zshrc; then
    echo "" >> ~/.zshrc
    echo "# NPM Global packages" >> ~/.zshrc
    echo 'export PATH="$HOME/.npm-global/bin:$PATH"' >> ~/.zshrc
    echo "✅ Added to ~/.zshrc for future sessions"
else
    echo "✅ Already in ~/.zshrc"
fi

echo ""
echo "Current session PATH updated!"
echo "Testing Vercel CLI..."
vercel --version

echo ""
echo "✨ You can now use: vercel login"
echo ""
