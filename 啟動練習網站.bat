@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在啟動「企業電腦網路期末考互動練習系統」...
echo 啟動完成後將自動開啟瀏覽器 (http://localhost:5173)
echo 若要關閉系統，直接關閉此視窗即可。
npm run dev
pause
