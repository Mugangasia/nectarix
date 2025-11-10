# Nectarix CMS Backend - Complete Guide

## 📋 Table of Contents
1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Installation](#installation)
4. [Project Structure](#project-structure)
5. [Modules](#modules)
6. [API Integration](#api-integration)
7. [Deployment](#deployment)

---

## Overview

The Nectarix CMS Backend is built with Laravel 11 and Filament 4, providing a powerful admin panel to manage the Nectarix e-commerce platform.

### Key Features
- ✅ Product Management
- ✅ Order Processing
- ✅ Customer Management
- ✅ Inventory Tracking
- ✅ Content Management
- ✅ SEO Optimization
- ✅ Media Library
- ✅ User Roles & Permissions
- ✅ Analytics Dashboard
- ✅ API for Frontend Integration

---

## Technology Stack

### Backend Framework
- **Laravel 11** - PHP Framework
- **SQLite** - Database (Development)
- **Filament 4** - Admin Panel

### Key Packages
- **Filament Shield** - Role-based access control
- **Spatie Media Library** - File management
- **TipTap Editor** - Rich text editing
- **Laravel SEO** - SEO management
- **Activity Log** - Audit trail

---

## Installation

### Quick Install (Recommended)

#### Windows PowerShell:
```powershell
cd CMS-backend
.\setup.ps1
```

#### Mac/Linux:
```bash
cd CMS-backend
chmod +x setup.sh
./setup.sh
```

### Manual Installation
See [INSTALLATION.md](INSTALLATION.md) for detailed step-by-step instructions.

---

## Project Structure

```
CMS-backend/
├── app/
│   ├── Filament/
│   │   ├── Clusters/
│   │   │   └── Products/
│   │   │       └── Resources/
│   │   │           ├── ProductResource.php
│   │   │           └── CategoryResource.php
│   │   ├── Resources/
│   │   │   ├── OrderResource.php
│   │   │   ├── CustomerResource.php
│   │   │   └── UserResource.php
│   │   ├── Pages/
│   │   │   ├── Dashboard.php
│   │   │   └── Settings/
│   │   └── Widgets/
│   │       ├── SalesChart.php
│   │       └── StatsOverview.php
│   ├── Models/
│   │   ├── Product.php
│   │   ├── Order.php
│   │   ├── Customer.php
│   │   └── Category.php
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/
│   │   └── Middleware/
│   └── Policies/
├── database/
│   ├── migrations/
│   ├── seeders/
│   └── database.sqlite
├── routes/
│   ├── web.php
│   ├── api.php
│   └── console.php
└── public/
    └── storage/
```

---

## Modules

### 1. Product Management
- Create, edit, delete products
- Product categories and tags
- Inventory management
- Pricing (regular and with VAT)
- Product variations (flavors, volumes)
- Featured products
- Stock status

### 2. Order Management
- View and process orders
- Order status tracking
- WhatsApp integration logs
- Customer information
- Order history
- Sales reports

### 3. Customer Management
- Customer profiles
- Order history
- Contact information
- Customer analytics

### 4. Content Management
- Pages (About, Contact, etc.)
- Blog posts
- SEO meta tags
- Media library

### 5. Settings
- General settings
- SEO settings
- Email configuration
- WhatsApp integration
- Shipping settings
- Tax configuration

---

## API Integration

### Setting up API for Frontend

#### 1. Create API Routes
```php
// routes/api.php
Route::prefix('v1')->group(function () {
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{id}', [ProductController::class, 'show']);
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
});
```

#### 2. Enable CORS
```bash
composer require fruitcake/laravel-cors
```

Configure in `config/cors.php`:
```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:5173'], // Your React app
```

#### 3. API Resources
Create transformers for clean API responses:
```bash
php artisan make:resource ProductResource
```

### Example API Endpoints

**Get All Products:**
```
GET /api/v1/products
Response: JSON array of products
```

**Get Single Product:**
```
GET /api/v1/products/{id}
Response: JSON product object
```

**Create Order:**
```
POST /api/v1/orders
Body: {
  "customer": {...},
  "items": [...],
  "total": 123.45
}
```

---

## Deployment

### Production Checklist

1. **Environment Configuration**
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://cms.nectarix.com
```

2. **Database**
- Switch to MySQL/PostgreSQL for production
- Set up regular backups

3. **Security**
```bash
# Update .env
SESSION_SECURE_COOKIE=true
SESSION_HTTP_ONLY=true
```

4. **Optimization**
```bash
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

5. **Queue Worker**
```bash
# Set up supervisor or systemd service
php artisan queue:work --daemon
```

6. **Scheduler**
Add to crontab:
```
* * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
```

### Deployment Platforms

- **VPS**: DigitalOcean, Linode, Vultr
- **Managed**: Laravel Forge, Ploi
- **Shared**: Check PHP version support

---

## Development Workflow

### Creating New Resources

```bash
# Create Product Resource
php artisan make:filament-resource Product --generate

# Create Migration
php artisan make:migration create_products_table

# Run Migration
php artisan migrate
```

### Testing

```bash
# Run tests
php artisan test

# Run specific test
php artisan test --filter ProductTest
```

### Code Quality

```bash
# Format code with Pint
./vendor/bin/pint

# Run static analysis
./vendor/bin/phpstan analyse
```

---

## Connecting to React Frontend

### 1. Install Axios in React
```bash
cd ../
npm install axios
```

### 2. Create API Service
```javascript
// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
});

export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`);
export const createOrder = (data) => api.post('/orders', data);

export default api;
```

### 3. Use in React Components
```javascript
import { getProducts } from '@/services/api';

const fetchProducts = async () => {
  const { data } = await getProducts();
  setProducts(data);
};
```

---

## Support

For issues and questions:
- Check the [Laravel Documentation](https://laravel.com/docs)
- Check the [Filament Documentation](https://filamentphp.com/docs/4.x)
- Review the INSTALLATION.md file

---

## License

Proprietary - Nectarix © 2025
