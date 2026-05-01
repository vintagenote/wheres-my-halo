# Deploy "Where's My Halo?" to GitHub Pages
# Run this script after creating your GitHub repository

param(
    [Parameter(Mandatory=$true)]
    [string]$Username
)

Write-Host "🚀 Deploying Where's My Halo? to GitHub Pages..." -ForegroundColor Cyan

# Check if git remote exists
$remote = git remote -v
if (-not $remote) {
    Write-Host "Adding GitHub remote..." -ForegroundColor Yellow
    git remote add origin "https://github.com/$Username/wheres-my-halo.git"
}

# Push to GitHub
Write-Host "Pushing code to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Code pushed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Go to: https://github.com/$Username/wheres-my-halo/settings/pages" -ForegroundColor White
    Write-Host "2. Under 'Source', select 'Deploy from a branch'" -ForegroundColor White
    Write-Host "3. Select 'main' branch and '/ (root)' folder" -ForegroundColor White
    Write-Host "4. Click 'Save'" -ForegroundColor White
    Write-Host ""
    Write-Host "Your blog will be live at: https://$Username.github.io/wheres-my-halo/" -ForegroundColor Green
} else {
    Write-Host "❌ Push failed. Make sure you:" -ForegroundColor Red
    Write-Host "   - Created the repository on GitHub" -ForegroundColor Yellow
    Write-Host "   - Are logged in to GitHub" -ForegroundColor Yellow
}
