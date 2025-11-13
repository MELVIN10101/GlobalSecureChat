# Deployment Guide

This guide will help you deploy Global Secure Chat to Vercel or Netlify.

## Prerequisites

- A GitHub account
- Your code pushed to a GitHub repository

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/global-secure-chat.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Vite settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **"Deploy"**
6. Your app will be live in ~2 minutes!

### Step 3: Custom Domain (Optional)

1. Go to your project settings
2. Click **"Domains"**
3. Add your custom domain
4. Follow DNS configuration instructions

## Option 2: Deploy to Netlify

### Step 1: Push to GitHub

Same as Vercel - push your code to GitHub first.

### Step 2: Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **"GitHub"** and authorize Netlify
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **"Deploy site"**
7. Your app will be live in ~2 minutes!

### Step 3: Custom Domain (Optional)

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Follow DNS configuration instructions

## Environment Variables

This app doesn't require any environment variables for basic functionality. All data is stored in browser localStorage.

## Build Configuration

Both `vercel.json` and `netlify.toml` are pre-configured with:
- Correct build commands
- Output directory
- SPA routing (redirects all routes to index.html)

## Troubleshooting

### Build Fails

1. Check that all dependencies are in `package.json`
2. Ensure Node.js version is 18+ (Vercel/Netlify auto-detect this)
3. Check build logs for specific errors

### Routing Issues (404 on refresh)

- Vercel: `vercel.json` handles this automatically
- Netlify: `netlify.toml` handles this automatically
- If issues persist, ensure the redirect rules are in place

### App Not Loading

1. Check browser console for errors
2. Verify the build completed successfully
3. Clear browser cache and try again

## Continuous Deployment

Both platforms support automatic deployments:
- **Vercel**: Automatically deploys on every push to main branch
- **Netlify**: Automatically deploys on every push to main branch

You can configure branch previews in both platforms for testing before production.

## Performance Tips

1. **Enable Compression**: Both platforms enable gzip/brotli automatically
2. **CDN**: Both platforms use global CDN for fast delivery
3. **Caching**: Static assets are cached automatically

## Monitoring

- **Vercel**: Built-in analytics and monitoring
- **Netlify**: Built-in analytics (enable in site settings)

## Support

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com

