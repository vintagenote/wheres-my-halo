# 🖤 Where's My Halo? - Quick Start

Your fashion magazine-style blog is ready!

## 📁 Project Location
`C:\Users\HUAWEI\.openclaw\workspace\wheres-my-halo\`

## 🚀 Deploy to GitHub Pages

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `wheres-my-halo`
3. Make it **Public**
4. Click **Create repository**

### Step 2: Deploy
Open PowerShell and run:
```powershell
cd C:\Users\HUAWEI\.openclaw\workspace\wheres-my-halo
.\deploy.ps1 -Username YOUR_GITHUB_USERNAME
```

### Step 3: Enable GitHub Pages
1. Go to: `https://github.com/YOUR_USERNAME/wheres-my-halo/settings/pages`
2. Under "Source", select **Deploy from a branch**
3. Select **main** branch and **/ (root)** folder
4. Click **Save**

Your blog will be live at: `https://YOUR_USERNAME.github.io/wheres-my-halo/`

## 💻 Run Locally

```powershell
cd C:\Users\HUAWEI\.openclaw\workspace\wheres-my-halo
npm install
npm run dev
```

Then open http://localhost:5173

## ✨ Features

- 🎨 **Black & White Fashion Design** - Sleek, magazine-style aesthetic
- 📱 **Responsive Grid** with infinite scrolling
- 📝 **Admin Panel** at `/admin` - Create posts easily
- 🏷️ **Category Filtering** - Fashion, Photography, Style, Architecture, Design
- ⭐ **Featured Posts** support
- 💾 **Auto-saves** to browser storage

## 📝 Creating Posts

1. Visit `/admin` or click "Write" in navigation
2. Fill in title, content, and optional image URL
3. Select category
4. Click "Publish Post"

Posts are saved to your browser's localStorage and will persist between sessions.

## 🎨 Design Highlights

- **Typography**: Cormorant Garamond (headings) + Inter (body)
- **Color Scheme**: Pure black & white with subtle grays
- **Animations**: Smooth fade-ins, hover effects, infinite scroll
- **Layout**: Masonry-style grid with featured post highlights

---

Enjoy your new blog! 🖤
