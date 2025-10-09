# Quick Start - VPS Deployment

## 🚀 Deploy in 3 Steps

### Step 1: Prepare Your VPS

SSH into your VPS and run:

```bash
# Download the setup script
wget https://raw.githubusercontent.com/yourusername/bitcoin-script/main/vps-setup.sh

# Make it executable and run
chmod +x vps-setup.sh
sudo ./vps-setup.sh
```

Or manually:

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Nginx
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Configure firewall
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable

# Create directory
sudo mkdir -p /var/www/bitcoin-script
sudo chown -R $USER:$USER /var/www/bitcoin-script
```

### Step 2: Configure Nginx

Copy the provided `nginx.conf` to your VPS:

```bash
# On your VPS
sudo nano /etc/nginx/sites-available/bitcoin-script
```

Paste the contents of `nginx.conf` (update `server_name` with your domain/IP).

Then enable it:

```bash
sudo ln -s /etc/nginx/sites-available/bitcoin-script /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Step 3: Deploy Your App

From your local machine:

```bash
# Build the app
npm run build

# Deploy using the script
./deploy.sh username@your-vps-ip /var/www/bitcoin-script
```

Or manually:

```bash
# Build
npm run build

# Transfer files
rsync -avz build/ username@your-vps-ip:/var/www/bitcoin-script/
```

That's it! Visit `http://your-vps-ip` to see your app! 🎉

---

## 🔒 Add SSL (Recommended)

```bash
# On your VPS
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

Certbot will automatically configure HTTPS and set up auto-renewal.

---

## 🐳 Docker Alternative (Even Easier!)

If you have Docker on your VPS:

```bash
# Build and run
docker-compose up -d

# Or without docker-compose
docker build -t bitcoin-script .
docker run -d -p 80:80 bitcoin-script
```

---

## 🆓 No VPS? Try These Free Options

### Vercel (Easiest)
```bash
npm install -g vercel
vercel login
vercel
```

### Netlify
1. Run `npm run build`
2. Drag and drop the `build/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/bitcoin-script",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then run:
```bash
npm run deploy
```

---

## 📋 Troubleshooting

**Can't connect after deployment?**
- Check firewall: `sudo ufw status`
- Check Nginx: `sudo systemctl status nginx`
- Check logs: `sudo tail -f /var/log/nginx/error.log`

**404 on page refresh?**
- Ensure `try_files $uri $uri/ /index.html;` is in your Nginx config

**Permission errors?**
- Fix permissions: `sudo chown -R www-data:www-data /var/www/bitcoin-script`

---

## 🔄 Update Your App

When you make changes:

```bash
# Build locally
npm run build

# Deploy
./deploy.sh username@your-vps-ip /var/www/bitcoin-script
```

The script automatically removes old files and uploads new ones.

---

## 💰 VPS Recommendations

- **DigitalOcean** - $4-6/month, excellent documentation
- **Linode** - $5/month, reliable
- **Vultr** - $3.50/month, good performance
- **Hetzner** - €4/month, best value in Europe
- **AWS Lightsail** - $3.50/month, integrates with AWS

For this static React app, the cheapest tier is more than enough!
