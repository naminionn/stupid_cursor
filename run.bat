@echo off
setlocal
cd /d "%~dp0"

:: Case 1: Running inside extracted portable folder (CatCursor3D.exe is right here)
if exist "%~dp0CatCursor3D.exe" (
    start "" /D "%~dp0" "%~dp0CatCursor3D.exe"
    exit /b 0
)

:: Case 2: Running from repository root (auto-extract portable ZIP, compile latest C# if available & sync assets)
set "ZIP=%~dp0dist\CatCursor3D-Windows-Portable.zip"
set "APPDIR=%~dp0dist\CatCursor3D-Portable"

if not exist "%ZIP%" (
    echo [ERROR] Khong tim thay CatCursor3D.exe hoac dist\CatCursor3D-Windows-Portable.zip
    pause
    exit /b 1
)

if not exist "%APPDIR%\CatCursor3D.exe" (
    echo Dang giai nen CatCursor3D-Windows-Portable.zip...
    powershell -NoProfile -ExecutionPolicy Bypass -Command "Expand-Archive -LiteralPath '%ZIP%' -DestinationPath '%APPDIR%' -Force"
    if errorlevel 1 (
        echo [ERROR] Giai nen that bai!
        pause
        exit /b 1
    )
)

:: Auto-compile latest CatCursorApp.cs with built-in Windows .NET 4.8 csc.exe if present
set "CSC=C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if exist "%~dp0CatCursorApp.cs" if exist "%CSC%" if exist "%APPDIR%\Microsoft.Web.WebView2.WinForms.dll" (
    taskkill /IM CatCursor3D.exe /F >nul 2>&1
    "%CSC%" /nologo /target:winexe /platform:x64 /optimize+ ^
      /out:"%APPDIR%\CatCursor3D.exe" ^
      /r:System.Windows.Forms.dll ^
      /r:System.Drawing.dll ^
      /r:System.Web.Extensions.dll ^
      /r:"%APPDIR%\Microsoft.Web.WebView2.Core.dll" ^
      /r:"%APPDIR%\Microsoft.Web.WebView2.WinForms.dll" ^
      "%~dp0CatCursorApp.cs"
)

:: Sync latest web assets from repo root
if exist "%~dp0cat-3d-engine.js" copy /Y "%~dp0cat-3d-engine.js" "%APPDIR%\cat-3d-engine.js" >nul
if exist "%~dp0overlay.html" copy /Y "%~dp0overlay.html" "%APPDIR%\overlay.html" >nul
if exist "%~dp0settings.html" copy /Y "%~dp0settings.html" "%APPDIR%\settings.html" >nul

start "" /D "%APPDIR%" "%APPDIR%\CatCursor3D.exe"
exit /b 0
