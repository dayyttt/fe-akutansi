# Cara Restart Development Server

Jika mengalami error 500 atau "Failed to reload", lakukan langkah berikut:

## Frontend (Vite)
```bash
# Stop server (Ctrl+C)
# Lalu jalankan ulang:
npm run dev
```

## Backend (Laravel)
```bash
# Jika menggunakan php artisan serve:
# Stop server (Ctrl+C)
# Lalu jalankan ulang:
php artisan serve

# Atau clear cache:
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

## Troubleshooting

### Error: "Failed to load resource: 500"
- Cek Laravel log: `storage/logs/laravel.log`
- Pastikan database sudah migrate
- Pastikan .env sudah dikonfigurasi

### Error: "Failed to reload /src/..."
- Restart Vite dev server
- Clear browser cache (Ctrl+Shift+R)
- Cek apakah ada syntax error di file

### Error: "Module not found"
- Pastikan semua dependencies sudah terinstall: `npm install`
- Cek apakah path import sudah benar
- Restart Vite dev server
