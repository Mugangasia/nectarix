#!/bin/bash
# Quick Setup Script for Unix/Linux/Mac
# Run this script to set up the Laravel + Filament 4 backend

echo "🚀 Setting up Nectarix CMS Backend..."

# Check if composer is installed
if ! command -v composer &> /dev/null
then
    echo "❌ Composer is not installed. Please install Composer first."
    exit 1
fi

echo "📦 Installing Laravel..."
composer create-project laravel/laravel . "11.*" --no-interaction

echo "🎨 Installing Filament 4..."
composer require filament/filament:"^4.0" --no-interaction

echo "⚙️ Installing Filament Panel..."
php artisan filament:install --panels --no-interaction

echo "💾 Creating SQLite Database..."
touch database/database.sqlite

echo "🗄️ Running Migrations..."
php artisan migrate --force

echo "🔑 Generating Application Key..."
php artisan key:generate

echo "✅ Basic setup complete!"
echo ""
echo "Next steps:"
echo "1. Run: php artisan make:filament-user (to create admin user)"
echo "2. Run: php artisan serve (to start development server)"
echo "3. Visit: http://localhost:8000/admin"
echo ""
echo "For full installation with all plugins, see INSTALLATION.md"
