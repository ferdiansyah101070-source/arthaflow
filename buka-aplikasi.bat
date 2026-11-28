@echo off
title Menjalankan ArthaFlow
echo ===================================================
echo 🚀 Memulai ArthaFlow Financial Tracker...
echo ===================================================
echo.

where node >nul 2>nul
if %errorlevel% equ 0 (
    echo [OK] Node.js terdeteksi. Memulai server lokal...
    start http://localhost:3000
    node server.js
) else (
    echo [INFO] Membuka langsung index.html di browser...
    start "" "index.html"
)
