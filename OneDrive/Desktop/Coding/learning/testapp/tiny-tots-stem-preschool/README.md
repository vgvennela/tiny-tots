# Tiny Tots STEM Preschool Website

A beautiful, modern, and responsive website for Tiny Tots STEM Preschool, designed specifically for children ages 2-6 and their parents.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Playful, colorful design perfect for a preschool audience
- **Interactive Elements**: Smooth animations and hover effects
- **SEO Optimized**: Clean, semantic HTML structure
- **Fast Loading**: Optimized for performance
- **Accessible**: Built with accessibility in mind

## 📱 Sections

1. **Hero Section**: Welcoming introduction with call-to-action
2. **About Section**: Philosophy, age range, and STEM focus
3. **Programs**: Age-appropriate curriculum for 2-6 year olds
4. **Location & Contact**: Address, hours, and Google Maps integration
5. **Gallery**: Interactive photo gallery with modal view
6. **Footer**: Contact information and social links

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd tiny-tots-stem-preschool
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🌐 Free Hosting Options

### Option 1: Vercel (Recommended)

1. **Create a GitHub repository**
   - Push your code to GitHub
   - Make sure the repository is public

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect it's a React app
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In your Vercel dashboard, go to project settings
   - Add your custom domain
   - Update DNS settings as instructed

### Option 2: Netlify

1. **Create a GitHub repository**
   - Push your code to GitHub

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with your GitHub account
   - Click "New site from Git"
   - Choose your repository
   - Set build command: `npm run build`
   - Set publish directory: `build`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In your Netlify dashboard, go to site settings
   - Add your custom domain
   - Update DNS settings as instructed

### Option 3: GitHub Pages

1. **Add homepage to package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/your-repo-name"
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add scripts to package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 Customization

### Colors
Edit the CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #4A90E2;
  --secondary-color: #F39C12;
  --accent-color: #E74C3C;
  /* ... other colors */
}
```

### Content
- Update text content in each component file
- Replace placeholder images with real photos
- Update contact information in `Location.js`
- Modify Google Maps link in `Location.js`

### Logo
Replace the graduation cap icon in `Header.js` and `Footer.js` with your own logo.

## 📞 Contact Information

Update the following in `src/components/Location.js`:
- Phone number
- Email address
- Physical address
- Business hours

## 🔗 Google Maps Integration

The website includes your Google Maps link: `https://maps.app.goo.gl/Je9cMVeFKkR4Yt7ZA`

## 📱 Mobile Optimization

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎯 SEO Features

- Semantic HTML structure
- Meta tags (add to `public/index.html`)
- Alt text for images
- Clean URL structure
- Fast loading times

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (not recommended)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Support

For questions or support:
- Email: info@tinytotsstem.com
- Phone: (123) 456-7890

---

**Built with ❤️ for Tiny Tots STEM Preschool**
