# 🚀 Website Deployment Guide

## ⚠️ **PRIVACY FIRST - Data Protection Setup**

### **Step 1: Secure Environment Variables**

Before deploying, set these environment variables (DO NOT commit them to Git):

1. **NEXTAUTH_SECRET** - Generate a strong secret key
2. **DATABASE_URL** - Only if using database (optional for this website)
3. **NEXT_PUBLIC_SITE_URL** - Your deployed website URL

### **Step 2: Generate Secret Keys**

```bash
# Generate a secure NEXTAUTH_SECRET (use any online generator)
# Or use Node.js:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🎯 **Deployment Platform: Vercel (RECOMMENDED - FREE)**

### **Why Vercel?**
- ✅ **100% FREE** for personal projects
- ✅ **Made by Next.js creators** - Perfect compatibility
- ✅ **Automatic deployments** from GitHub
- ✅ **HTTPS & Custom Domain** free
- ✅ **No Credit Card** required
- ✅ **Built-in CI/CD**

---

## 📋 **Exact Deployment Steps**

### **Option A: Deploy via Vercel Dashboard (Easiest)**

#### **Step 1: Prepare Your Code**

1. **Make sure `.env.local` is NOT committed to Git**
   ```bash
   # Check .gitignore file has:
   .env.local
   .env*.local
   .next
   node_modules
   ```

2. **Push to GitHub** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

#### **Step 2: Deploy on Vercel**

1. **Go to Vercel**: https://vercel.com
2. **Sign up/Login** with GitHub
3. **Click "Add New Project"**
4. **Import your GitHub repository**
5. **Configure Project**:
   - Framework Preset: **Next.js**
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

6. **Add Environment Variables** (IMPORTANT for privacy):
   ```
   NEXTAUTH_SECRET = [Generate a long random string]
   NEXT_PUBLIC_SITE_URL = https://your-site.vercel.app
   DATABASE_URL = [Only if you're using database, otherwise skip]
   ```

7. **Click "Deploy"**
8. **Wait 2-3 minutes** for build
9. **Done!** Your site is live at: `https://your-site.vercel.app`

---

### **Option B: Deploy via Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (Select your account)
# - Link to existing project? No
# - Project name? sahil-birthday-website (or your choice)
# - Directory? ./
# - Override settings? No

# Set environment variables
vercel env add NEXTAUTH_SECRET
vercel env add NEXT_PUBLIC_SITE_URL
vercel env add DATABASE_URL  # Optional

# Redeploy with env vars
vercel --prod
```

---

## 🔒 **Privacy Protection Checklist**

### **✅ What's Protected (Not Public):**

1. **`.env.local`** - Never committed, only set in Vercel dashboard
2. **Admin Routes** (`/admin/*`) - Protected by authentication
3. **API Routes** (`/api/*`) - Server-side only
4. **Database** - Not required, or can use private Vercel Postgres
5. **Image Files** - Stored in `public/` (public, but no sensitive data)

### **⚠️ What's Public (By Design):**

1. **Website Content** - Birthday messages, photos, etc.
2. **Static Files** - Images in `public/static/` folder
3. **Client-Side Code** - JavaScript bundles (but no secrets)

### **🛡️ Additional Security Steps:**

1. **Change Admin Password** after deployment:
   - Go to `/admin/login`
   - Default: `admin@sahil-birthday.com` / `admin123`
   - **CHANGE THIS** if you enable database

2. **Enable Password Protection** (Optional):
   - In Vercel Dashboard → Settings → Password Protection
   - Set a password for the entire site (if needed)

3. **Restrict Admin Routes**:
   - Admin panel already requires authentication
   - Only accessible at `/admin/login` with credentials

---

## 🌐 **Alternative Free Platforms**

### **Option 1: Netlify (Free)**

1. **Go to**: https://www.netlify.com
2. **Sign up** with GitHub
3. **New site from Git** → Select your repo
4. **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. **Add environment variables** in Site settings
6. **Deploy**

### **Option 2: Railway (Free Tier)**

1. **Go to**: https://railway.app
2. **New Project** → Deploy from GitHub
3. **Select your repo**
4. **Add environment variables**
5. **Deploy**

### **Option 3: Render (Free Tier)**

1. **Go to**: https://render.com
2. **New Web Service**
3. **Connect GitHub repo**
4. **Build command**: `npm install && npm run build`
5. **Start command**: `npm start`
6. **Add environment variables**
7. **Deploy**

---

## ✅ **Post-Deployment Checklist**

- [ ] Website loads at provided URL
- [ ] All images display correctly
- [ ] Navigation works (Memories, Dreams, etc.)
- [ ] Chess game works
- [ ] Chatbot (Jaan) appears and works
- [ ] Background music works
- [ ] Admin panel accessible (if needed)
- [ ] Environment variables set correctly
- [ ] No errors in browser console

---

## 🆘 **Troubleshooting**

### **Issue: Build Fails**
```bash
# Check build logs in Vercel dashboard
# Common fixes:
- Ensure all dependencies in package.json
- Check Node.js version (should be 18+)
- Verify next.config.js is correct
```

### **Issue: Environment Variables Not Working**
```bash
# In Vercel:
1. Go to Project Settings → Environment Variables
2. Add variables for Production, Preview, Development
3. Redeploy
```

### **Issue: Images Not Loading**
```bash
# Ensure images are in public/static/images/
# Check file paths are correct
# Verify next.config.js allows image domains
```

---

## 📝 **Quick Reference**

**Vercel Dashboard**: https://vercel.com/dashboard  
**Your Site**: `https://your-project.vercel.app`  
**Documentation**: https://vercel.com/docs

---

## 🎉 **You're All Set!**

Once deployed, your website will be:
- ✅ **Live on the internet**
- ✅ **HTTPS secure**
- ✅ **Free forever** (personal use)
- ✅ **Auto-updates** on every Git push
- ✅ **Privacy protected** (no data leaks)

**Enjoy your beautiful birthday website! 🎂🎉**

