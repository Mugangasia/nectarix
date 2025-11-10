## 🎯 Installation Guide - Nectarix CMS Backend

### Prerequisites
- PHP >= 8.2
- Composer
- Node.js & NPM (for Filament assets)
- SQLite extension enabled

### Step-by-Step Installation

#### 1. Navigate to the backend folder
```bash
cd CMS-backend
```

#### 2. Install Laravel via Composer
```bash
composer create-project laravel/laravel . "11.*"
```

#### 3. Install Filament 4
```bash
composer require filament/filament:"^4.0"
php artisan filament:install --panels
```

#### 4. Configure SQLite Database
```bash
# The .env file is already configured for SQLite
# Just create the database file
touch database/database.sqlite

# Or on Windows PowerShell:
New-Item database/database.sqlite -ItemType File
```

#### 5. Run Migrations
```bash
php artisan migrate
```

#### 6. Create Admin User
```bash
php artisan make:filament-user
```
Follow the prompts to create your admin account.

#### 7. Install Filament Shield (Permissions)
```bash
composer require bezhansalleh/filament-shield:"^4.0"
php artisan vendor:publish --tag=filament-shield-config
php artisan shield:install
php artisan shield:generate --all
```

#### 8. Install Media Library
```bash
composer require filament/spatie-laravel-media-library-plugin:"^4.0"
composer require spatie/laravel-medialibrary:"^11.0"
php artisan vendor:publish --provider="Spatie\MediaLibrary\MediaLibraryServiceProvider"
php artisan migrate
```

#### 9. Install TipTap Editor
```bash
composer require awcodes/filament-tiptap-editor:"^4.0"
```

#### 10. Install Curator (File Manager)
```bash
composer require awcodes/filament-curator:"^4.0"
php artisan curator:install
php artisan migrate
```

#### 11. Install SEO Package
```bash
composer require ralphjsmit/laravel-seo:"^2.0"
composer require awcodes/filament-seo:"^4.0"
```

#### 12. Install Blog Module (Optional)
```bash
composer require stephenjude/filament-blog:"^4.0"
php artisan vendor:publish --tag=filament-blog-migrations
php artisan migrate
```

#### 13. Install Additional Plugins (Optional)
```bash
# Menu Builder
composer require datlechin/filament-menu-builder:"^4.0"

# Excel Export
composer require pxlrbt/filament-excel:"^4.0"

# Activity Log
composer require noxoua/filament-activity-log:"^4.0"

# Backup Management
composer require shuvroroy/filament-spatie-laravel-backup:"^4.0"

# Translation Manager
composer require kenepa/translation-manager:"^4.0"

# 2FA & User Profile
composer require jeffgreco13/filament-breezy:"^4.0"
```

#### 14. Build Assets
```bash
npm install
npm run build
```

#### 15. Start Development Server
```bash
php artisan serve
```

#### 16. Access Admin Panel
Open your browser and navigate to:
```
http://localhost:8000/admin
```

Login with the credentials you created in step 6.

---

## 🔧 Configuration

### Storage Link
```bash
php artisan storage:link
```

### Queue Worker (if using queues)
```bash
php artisan queue:work
```

### Scheduled Tasks (in production)
Add to crontab:
```
* * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
```

---

## 📝 Creating Resources

### Create a new Filament Resource
```bash
php artisan make:filament-resource Product --generate
```

### Create a new Model with Migration
```bash
php artisan make:model Product -m
```

### Create a new Page
```bash
php artisan make:filament-page Settings
```

### Create a new Widget
```bash
php artisan make:filament-widget StatsOverview --stats-overview
```

---

## 🐛 Troubleshooting

### Clear Cache
```bash
php artisan optimize:clear
```

### Re-generate Permissions
```bash
php artisan shield:generate --all
```

### Reset Database
```bash
php artisan migrate:fresh --seed
```

---

## 📚 Next Steps

1. Customize the admin panel theme
2. Create custom resources for your content
3. Configure email settings
4. Set up backups
5. Configure SEO settings
6. Create custom widgets for dashboard

---

## 🔒 Production Checklist

- [ ] Set `APP_ENV=production` in `.env`
- [ ] Set `APP_DEBUG=false` in `.env`
- [ ] Configure proper database
- [ ] Set up email service
- [ ] Configure backups
- [ ] Enable HTTPS
- [ ] Set up cron jobs
- [ ] Configure proper file permissions
- [ ] Set up monitoring
- [ ] Enable 2FA for admin users

---

For more information, visit:
- [Laravel Documentation](https://laravel.com/docs)
- [Filament Documentation](https://filamentphp.com/docs/4.x)
