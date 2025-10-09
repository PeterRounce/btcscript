# 🚀 Deployment Cheat Sheet

## Choose Your Method

```
┌─────────────────────────────────────────────────────────────┐
│                    DEPLOYMENT OPTIONS                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1️⃣  VERCEL (Easiest - Free)                                │
│     → npm run deploy:vercel                                 │
│     ✅ Auto SSL, CDN, Zero config                           │
│                                                              │
│  2️⃣  NETLIFY (Easy - Free)                                  │
│     → Drag & drop build/ folder                            │
│     ✅ Auto SSL, Forms, Serverless functions               │
│                                                              │
│  3️⃣  VPS with Nginx (Full Control)                          │
│     → ./deploy.sh user@vps-ip                              │
│     ✅ Your infrastructure, Custom domain                   │
│                                                              │
│  4️⃣  Docker (Portable)                                       │
│     → docker-compose up -d                                  │
│     ✅ Consistent environment, Easy scaling                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Recommended Path by Use Case

### Just Want to Share the App? → **Vercel**
```bash
npm install -g vercel
vercel login
vercel
```
Done in 2 minutes! Gets you: `https://bitcoin-script.vercel.app`

### Learning DevOps? → **VPS + Nginx**
```bash
# On VPS
sudo ./vps-setup.sh

# On local
./deploy.sh user@your-vps-ip
```

### Need Containers? → **Docker**
```bash
docker-compose up -d
```

---

## 📊 Comparison

| Feature | Vercel | Netlify | VPS | Docker |
|---------|--------|---------|-----|--------|
| Setup Time | 2 min | 2 min | 15 min | 10 min |
| Cost | Free | Free | $3-6/mo | $3-6/mo |
| SSL/HTTPS | Auto | Auto | Manual | Manual |
| Custom Domain | ✅ | ✅ | ✅ | ✅ |
| CDN | ✅ | ✅ | ❌ | ❌ |
| Control | Low | Low | Full | Full |
| Scaling | Auto | Auto | Manual | Manual |

---

## 🔥 One-Command Deploys

### Production Build
```bash
npm run build
```

### Deploy to VPS
```bash
npm run deploy:vps
# or
./deploy.sh user@vps-ip /var/www/bitcoin-script
```

### Deploy to Vercel
```bash
npm run deploy:vercel
```

### Deploy to Netlify
```bash
npm run deploy:netlify
```

### Docker Deploy
```bash
docker-compose up -d
```

---

## 🎬 Complete VPS Walkthrough

### 1. Initial VPS Setup (One Time)
```bash
ssh root@your-vps-ip

# Run setup
curl -O https://your-repo/vps-setup.sh
chmod +x vps-setup.sh
sudo ./vps-setup.sh
```

### 2. Configure Nginx (One Time)
```bash
# Copy nginx config
sudo nano /etc/nginx/sites-available/bitcoin-script
# Paste config from nginx.conf file
# Update server_name to your domain/IP

# Enable site
sudo ln -s /etc/nginx/sites-available/bitcoin-script /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 3. Deploy (Every Update)
```bash
# From local machine
./deploy.sh root@your-vps-ip /var/www/bitcoin-script
```

### 4. Add SSL (Recommended, One Time)
```bash
# On VPS
sudo certbot --nginx -d your-domain.com
```

---

## 🐛 Quick Fixes

### App not loading?
```bash
# Check Nginx status
sudo systemctl status nginx

# Check logs
sudo tail -f /var/log/nginx/error.log

# Restart Nginx
sudo systemctl restart nginx
```

### 404 on refresh?
Add to nginx config:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Permission denied?
```bash
sudo chown -R www-data:www-data /var/www/bitcoin-script
sudo chmod -R 755 /var/www/bitcoin-script
```

### Can't connect?
```bash
# Check firewall
sudo ufw status

# Allow HTTP/HTTPS
sudo ufw allow 'Nginx Full'
```

---

## 📱 Test Your Deployment

After deploying, test these:

- [ ] Homepage loads: `http://your-domain.com`
- [ ] Can switch between scripts
- [ ] Execute button works
- [ ] Back button works
- [ ] Page refresh works (no 404)
- [ ] Mobile responsive
- [ ] HTTPS works (if configured)

---

## 🔄 Update Workflow

```bash
# Make changes to your code
vim src/App.js

# Test locally
npm start

# Deploy
npm run build
./deploy.sh user@vps-ip
```

---

## 💡 Pro Tips

1. **Use .env for secrets** - Don't commit API keys
2. **Set up monitoring** - UptimeRobot, Pingdom (free tiers)
3. **Enable gzip** - Already in nginx.conf
4. **Cache static assets** - Already configured
5. **Use CDN** - CloudFlare (free) for extra speed
6. **Backup regularly** - Script your VPS backups
7. **Monitor logs** - Set up log rotation

---

## 🆘 Need Help?

1. Check [DEPLOYMENT.md](DEPLOYMENT.md) - Full detailed guide
2. Check [QUICKSTART.md](QUICKSTART.md) - Step-by-step instructions
3. Review logs: `sudo tail -f /var/log/nginx/error.log`
4. Test nginx config: `sudo nginx -t`
5. Verify file permissions: `ls -la /var/www/bitcoin-script`

---

## 🎉 Success Checklist

After deployment, you should have:

- ✅ App accessible at your domain/IP
- ✅ All demo scripts working
- ✅ Navigation working (no 404s on refresh)
- ✅ Mobile responsive
- ✅ Fast loading (static files cached)
- ✅ HTTPS enabled (recommended)
- ✅ Firewall configured
- ✅ Nginx logs accessible

**Congratulations! Your Bitcoin Script Visualizer is live! 🚀**
