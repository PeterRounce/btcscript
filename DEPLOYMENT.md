# Deployment Guide - Publishing to VPS

This guide covers deploying your Bitcoin Script Visualizer to a VPS (Virtual Private Server).

## Prerequisites

- A VPS with Ubuntu/Debian (or similar Linux distribution)
- SSH access to your VPS
- Domain name (optional, but recommended)
- Node.js installed on VPS (v14 or higher)

## Option 1: Static Deployment with Nginx (Recommended)

This is the most efficient method for React apps - build once, serve static files.

### Step 1: Build the Production App

On your local machine:

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Step 2: Connect to Your VPS

```bash
ssh username@your-vps-ip
```

### Step 3: Install Nginx

```bash
sudo apt update
sudo apt install nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Step 4: Transfer Build Files to VPS

From your local machine:

```bash
# Using SCP
scp -r build/* username@your-vps-ip:/var/www/bitcoin-script

# Or using rsync (more efficient)
rsync -avz build/ username@your-vps-ip:/var/www/bitcoin-script/
```

### Step 5: Configure Nginx

On your VPS, create a new Nginx configuration:

```bash
sudo nano /etc/nginx/sites-available/bitcoin-script
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;  # or your VPS IP
    
    root /var/www/bitcoin-script;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Caching for static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/bitcoin-script /etc/nginx/sites-enabled/
sudo nginx -t  # Test configuration
sudo systemctl reload nginx
```

### Step 6: Set Up Firewall

```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

### Step 7: Optional - SSL Certificate (HTTPS)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Option 2: Node.js with PM2 (For Development Server)

⚠️ **Not recommended for production**, but useful for testing.

### Step 1: Install Node.js and PM2 on VPS

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 globally
sudo npm install -g pm2
```

### Step 2: Transfer Your Project to VPS

```bash
# From local machine
rsync -avz --exclude 'node_modules' --exclude 'build' . username@your-vps-ip:/home/username/bitcoin-script/
```

### Step 3: Install Dependencies and Start

On your VPS:

```bash
cd /home/username/bitcoin-script
npm install
pm2 start npm --name "bitcoin-script" -- start
pm2 startup
pm2 save
```

### Step 4: Configure Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Option 3: Docker Deployment

### Step 1: Create Dockerfile

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Step 2: Create nginx.conf

```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

### Step 3: Build and Deploy

```bash
# Build Docker image
docker build -t bitcoin-script .

# Transfer to VPS and run
docker save bitcoin-script | ssh username@your-vps-ip docker load
ssh username@your-vps-ip "docker run -d -p 80:80 bitcoin-script"
```

---

## Quick Deploy Script

Create this script for easy redeployment:

```bash
#!/bin/bash
# deploy.sh

echo "Building production bundle..."
npm run build

echo "Deploying to VPS..."
rsync -avz --delete build/ username@your-vps-ip:/var/www/bitcoin-script/

echo "Restarting Nginx..."
ssh username@your-vps-ip "sudo systemctl reload nginx"

echo "✅ Deployment complete!"
echo "Visit: http://your-domain.com"
```

Make it executable:
```bash
chmod +x deploy.sh
```

---

## Post-Deployment Checklist

- [ ] Test the site in a browser
- [ ] Verify all routes work (refresh on any page)
- [ ] Check mobile responsiveness
- [ ] Set up SSL certificate for HTTPS
- [ ] Configure firewall rules
- [ ] Set up monitoring (optional)
- [ ] Configure backups (optional)

---

## Troubleshooting

**Issue: 404 errors on page refresh**
- Make sure Nginx has `try_files $uri $uri/ /index.html;`

**Issue: Permission denied errors**
- Set correct permissions: `sudo chown -R www-data:www-data /var/www/bitcoin-script`

**Issue: Changes not showing up**
- Clear browser cache or use hard refresh (Ctrl+F5)
- Check if old files are cached on the server

**Issue: "Cannot GET /" error**
- Ensure index.html is in the correct directory
- Verify Nginx root path is correct

---

## Monitoring & Maintenance

### Check Nginx Logs
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Update the App
```bash
# Local machine
npm run build
./deploy.sh
```

### Server Resources
```bash
# Check disk space
df -h

# Check memory
free -m

# Check CPU
top
```

---

## Cost Optimization

- **VPS Providers**: DigitalOcean ($5/mo), Linode ($5/mo), Vultr ($3.50/mo), AWS Lightsail ($3.50/mo)
- **Free Alternatives**: Netlify, Vercel, GitHub Pages, Cloudflare Pages (better for static sites)

For a React app like this, **Netlify or Vercel** might be easier and free!
