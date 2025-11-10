# Quick Setup Script for Windows PowerShell
# Run this script to set up the Laravel + Filament 4 backend

Write-Host "🚀 Setting up Nectarix CMS Backend..." -ForegroundColor Green

# Check if composer is installed
if (!(Get-Command composer -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Composer is not installed. Please install Composer first." -ForegroundColor Red
    exit 1
}

Write-Host "📦 Installing Laravel..." -ForegroundColor Cyan
composer create-project laravel/laravel . "11.*" --no-interaction

Write-Host "🎨 Installing Filament 4..." -ForegroundColor Cyan
composer require filament/filament:"^4.0" --no-interaction

Write-Host "⚙️ Installing Filament Panel..." -ForegroundColor Cyan
php artisan filament:install --panels --no-interaction

Write-Host "💾 Creating SQLite Database..." -ForegroundColor Cyan
New-Item -Path "database/database.sqlite" -ItemType File -Force

Write-Host "🗄️ Running Migrations..." -ForegroundColor Cyan
php artisan migrate --force

Write-Host "🔑 Generating Application Key..." -ForegroundColor Cyan
php artisan key:generate

Write-Host "✅ Basic setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Run: php artisan make:filament-user (to create admin user)" -ForegroundColor White
Write-Host "2. Run: php artisan serve (to start development server)" -ForegroundColor White
Write-Host "3. Visit: http://localhost:8000/admin" -ForegroundColor White
Write-Host ""
Write-Host "For full installation with all plugins, see INSTALLATION.md" -ForegroundColor Cyan
