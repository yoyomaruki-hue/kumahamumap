@echo off
chcp 65001 >nul
cd /d "%~dp0"

set PORT=8000
if not "%~1"=="" set PORT=%~1

echo ローカル Web サーバーを起動します...
echo トップページ: http://127.0.0.1:%PORT%/
echo バトル画面  : http://127.0.0.1:%PORT%/battle.html
echo 停止するには Ctrl + C を押すか、このウィンドウを閉じてください。
echo.

start /b cmd /c "ping -n 2 127.0.0.1 >nul && start http://127.0.0.1:%PORT%/"

where py >nul 2>&1
if %ERRORLEVEL%==0 (
    py -m http.server %PORT% --bind 127.0.0.1
) else (
    python -m http.server %PORT% --bind 127.0.0.1
)

pause
