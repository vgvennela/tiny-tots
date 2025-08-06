# 🚀 Deployment Guide - Tiny Tots STEM Preschool

## 🌐 Free Hosting Options

### Option 1: Netlify (Recommended)

#### Step 1: Prepare Your Project
1. Make sure your project builds successfully:
   ```bash
   npm run build
   ```

#### Step 2: Deploy to Netlify
1. **Go to [netlify.com](https://netlify.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New site from Git"**
4. **Choose your repository** (tiny-tots-stem-preschool)
5. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `build`
6. **Click "Deploy site"**

#### Step 3: Custom Domain (Optional)
1. **Go to Site settings > Domain management**
2. **Add custom domain** (e.g., tinytotsstem.com)
3. **Configure DNS** as instructed by Netlify

### Option 2: Vercel (Alternative)

#### Step 1: Deploy to Vercel
1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New Project"**
4. **Import your repository**
5. **Deploy automatically**

### Option 3: GitHub Pages

#### Step 1: Add GitHub Pages
1. **Go to your repository settings**
2. **Scroll to "Pages" section**
3. **Select source: "Deploy from a branch"**
4. **Choose branch: "main" and folder: "/ (root)"**

#### Step 2: Configure for React Router
Add this to your `public/index.html`:
```html
<script>
  (function(){
    let redirect = sessionStorage.redirect;
    delete sessionStorage.redirect;
    if (redirect && redirect != location.href) {
      history.replaceState(null, null, redirect);
    }
  })();
</script>
```

## 📋 Pre-Deployment Checklist

- [ ] All images are optimized
- [ ] Logo displays correctly
- [ ] Contact information is accurate
- [ ] All links work properly
- [ ] Mobile responsive design works
- [ ] Performance is optimized

## 🔧 Post-Deployment Tasks

1. **Test all functionality** on the live site
2. **Check mobile responsiveness**
3. **Verify contact forms work**
4. **Test navigation links**
5. **Optimize images if needed**
6. **Set up Google Analytics** (optional)

## 🌟 Recommended: Netlify Deployment

**Why Netlify is best for your preschool website:**
- ✅ **Free hosting** with generous limits
- ✅ **Custom domain** support
- ✅ **SSL certificate** included
- ✅ **Fast CDN** worldwide
- ✅ **Easy updates** from Git
- ✅ **Form handling** (for contact forms)
- ✅ **Analytics** included

## 📞 Support

If you need help with deployment:
1. Check the build logs for errors
2. Verify all dependencies are installed
3. Ensure the build command works locally
4. Contact support if issues persist

---

**Your website will be live at:** `https://your-site-name.netlify.app`
**Custom domain:** `https://yourdomain.com` (after setup) 