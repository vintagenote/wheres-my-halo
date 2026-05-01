# Deploy "Where's My Halo?" to GitHub Pages

## Option 1: Deploy Using GitHub Website (Easiest)

### Step 1: Create a GitHub Repository
1. Go to https://github.com/new
2. Repository name: `wheres-my-halo`
3. Make it **Public**
4. Click **Create repository**

### Step 2: Push Your Code
Run these commands in your project folder:

```bash
cd C:\Users\HUAWEI\.openclaw\workspace\wheres-my-halo

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/wheres-my-halo.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in the left sidebar)
3. Under "Source", select **Deploy from a branch**
4. Select **main** branch and **/ (root)** folder
5. Click **Save**

Your blog will be live at: `https://YOUR_USERNAME.github.io/wheres-my-halo/`

## Option 2: Deploy Using npm (If you have Git set up)

```bash
npm run deploy
```

This will build and deploy automatically using gh-pages.

## Features

✅ Modern black & white fashion magazine design
✅ Grid layout with infinite scrolling
✅ Easy-to-use admin panel for creating posts
✅ Responsive design for all devices
✅ Sample posts included
✅ Category filtering
✅ Featured posts support

## Admin Panel

Visit `/admin` or click "Write" in the navigation to:
- Create new blog posts
- Add images (via URL)
- Format content with toolbar
- Delete posts
- Mark posts as featured

All posts are saved to your browser's localStorage.
