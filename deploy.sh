#!/bin/bash

# Bitcoin Script Visualizer - VPS Deployment Script
# Usage: ./deploy.sh [VPS_USER@VPS_IP] [DEPLOY_PATH]

set -e  # Exit on any error

# Configuration (update these)
VPS_USER="${1:-root@your-vps-ip}"
DEPLOY_PATH="${2:-/var/www/bitcoin-script}"

echo "🚀 Bitcoin Script Visualizer - Deployment Script"
echo "================================================="
echo "Target: $VPS_USER:$DEPLOY_PATH"
echo ""

# Step 1: Build production bundle
echo "📦 Building production bundle..."
npm run build

if [ ! -d "build" ]; then
    echo "❌ Build failed - build directory not found"
    exit 1
fi

echo "✅ Build completed successfully"
echo ""

# Step 2: Create remote directory if it doesn't exist
echo "📁 Ensuring remote directory exists..."
ssh "$VPS_USER" "mkdir -p $DEPLOY_PATH"

# Step 3: Deploy files
echo "📤 Deploying files to VPS..."
rsync -avz --delete \
    --exclude '.git' \
    --exclude 'node_modules' \
    --exclude '.env' \
    build/ "$VPS_USER:$DEPLOY_PATH/"

echo "✅ Files deployed successfully"
echo ""

# Step 4: Set correct permissions
echo "🔐 Setting permissions..."
ssh "$VPS_USER" "sudo chown -R www-data:www-data $DEPLOY_PATH || chown -R nginx:nginx $DEPLOY_PATH || true"

# Step 5: Reload Nginx
echo "🔄 Reloading Nginx..."
ssh "$VPS_USER" "sudo systemctl reload nginx || sudo service nginx reload || true"

echo ""
echo "✨ Deployment complete! ✨"
echo ""
echo "🌐 Your app should now be live!"
echo "📊 Check logs: ssh $VPS_USER 'sudo tail -f /var/log/nginx/access.log'"
echo ""
