#!/bin/bash

# Initial VPS Setup Script for Bitcoin Script Visualizer
# Run this once on your VPS to prepare it for deployment

set -e

echo "🔧 Bitcoin Script Visualizer - VPS Setup"
echo "========================================="
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "⚠️  Please run as root or with sudo"
    exit 1
fi

# Update system
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Install Nginx
echo "🌐 Installing Nginx..."
apt install -y nginx

# Start and enable Nginx
systemctl start nginx
systemctl enable nginx

# Install UFW firewall if not present
echo "🔥 Configuring firewall..."
apt install -y ufw
ufw allow 'Nginx Full'
ufw allow OpenSSH
echo "y" | ufw enable

# Create web directory
echo "📁 Creating web directory..."
mkdir -p /var/www/bitcoin-script
chown -R www-data:www-data /var/www/bitcoin-script

# Install certbot for SSL (optional, but recommended)
echo "🔒 Installing Certbot for SSL..."
apt install -y certbot python3-certbot-nginx

echo ""
echo "✅ VPS setup complete!"
echo ""
echo "Next steps:"
echo "1. Copy nginx.conf to /etc/nginx/sites-available/bitcoin-script"
echo "2. Create symlink: ln -s /etc/nginx/sites-available/bitcoin-script /etc/nginx/sites-enabled/"
echo "3. Test config: nginx -t"
echo "4. Reload nginx: systemctl reload nginx"
echo "5. Run deploy.sh from your local machine"
echo "6. Optional: Setup SSL with 'certbot --nginx -d your-domain.com'"
echo ""
