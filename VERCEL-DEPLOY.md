# Vercel Deployment Guide

## Quick Deploy to Vercel (Easiest Option!)

Vercel is perfect for React apps - free hosting, automatic HTTPS, and global CDN.

### Step 1: Login to Vercel

```bash
vercel login
```

This will open your browser to authenticate. You can login with:
- GitHub
- GitLab
- Bitbucket
- Email

### Step 2: Deploy

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your username/team
- **Link to existing project?** → No
- **What's your project's name?** → bitcoin-script (or any name)
- **In which directory is your code located?** → ./
- **Want to override settings?** → No

Vercel will:
1. Detect it's a React app
2. Build your project (`npm run build`)
3. Deploy to a URL like `https://bitcoin-script-xyz.vercel.app`
4. Give you a preview URL immediately

### Step 3: Production Deploy

For subsequent deploys:

```bash
vercel --prod
```

Or use the npm script:

```bash
npm run deploy:vercel
```

---

## Custom Domain (Optional)

After deploying, you can add a custom domain:

1. Go to your project on vercel.com
2. Settings → Domains
3. Add your domain
4. Update your DNS records as instructed

---

## Automatic Deployments (Recommended)

Connect your GitHub repository for automatic deployments:

1. Push your code to GitHub
2. Import project on vercel.com from GitHub
3. Every push to main branch = automatic deployment
4. Pull requests get preview URLs

---

## Configuration File (Optional)

Create `vercel.json` for custom settings:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start",
  "cleanUrls": true,
  "trailingSlash": false
}
```

---

## Vercel Benefits

✅ **Free tier includes:**
- Unlimited deployments
- Automatic HTTPS
- Global CDN (fast worldwide)
- Preview deployments for PRs
- 100GB bandwidth/month
- Custom domains

✅ **Zero configuration** - works out of the box for React

✅ **Instant rollbacks** - revert to any previous deployment

✅ **Environment variables** - configure via dashboard

---

## Troubleshooting

### Build fails?
Check build logs in the Vercel dashboard or CLI output.

Common fixes:
```bash
# Clear cache and rebuild
rm -rf node_modules build
npm install
npm run build
```

### 404 on routes?
Vercel automatically handles React Router, but if you have issues,
create `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## Alternative: GitHub Pages (Also Free)

If you prefer GitHub Pages:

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

Then deploy:
```bash
npm run deploy
```

---

## Summary

**Easiest:** Vercel CLI (what we just installed)
```bash
vercel login
vercel --prod
```

**Most automated:** Connect GitHub to Vercel

**No account needed:** Use VPS method from DEPLOYMENT.md

Choose what works best for you! 🚀
