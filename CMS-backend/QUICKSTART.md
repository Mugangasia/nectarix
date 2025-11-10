# 🚀 Quick Start - Nectarix CMS Backend

## Installation (Choose One Method)

### Method 1: Automated Setup (Recommended)
```powershell
# Windows
cd CMS-backend
.\setup.ps1
php artisan make:filament-user
php artisan serve
```

### Method 2: Manual Setup
```bash
cd CMS-backend
composer create-project laravel/laravel . "11.*"
composer require filament/filament:"^4.0"
php artisan filament:install --panels
touch database/database.sqlite  # Windows: New-Item database/database.sqlite
php artisan migrate
php artisan make:filament-user
php artisan serve
```

## Access Admin Panel
```
URL: http://localhost:8000/admin
Login with credentials created above
```

## Common Commands

### Development
```bash
php artisan serve              # Start server
php artisan migrate           # Run migrations
php artisan db:seed           # Seed database
php artisan optimize:clear    # Clear all caches
```

### Filament Resources
```bash
php artisan make:filament-resource Product --generate
php artisan make:filament-page Settings
php artisan make:filament-widget StatsOverview
```

### Permissions
```bash
php artisan shield:generate --all    # Generate permissions
php artisan shield:super-admin       # Make user super admin
```

## Project Structure
```
CMS-backend/
├── app/Filament/         # Admin panel resources
├── database/            # Migrations & seeds
├── routes/api.php       # API endpoints
└── public/             # Public assets
```

## Essential Packages to Install Next

```bash
# Media Library
composer require filament/spatie-laravel-media-library-plugin:"^4.0"

# Rich Text Editor
composer require awcodes/filament-tiptap-editor:"^4.0"

# Permissions
composer require bezhansalleh/filament-shield:"^4.0"

# File Manager
composer require awcodes/filament-curator:"^4.0"
```

## Need Help?
- 📖 Read: INSTALLATION.md (detailed setup)
- 📚 Read: GUIDE.md (complete documentation)
- 🌐 Visit: https://filamentphp.com/docs/4.x
- 🌐 Visit: https://laravel.com/docs
