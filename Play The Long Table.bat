@echo off
rem
rem  Double-click this file to play (Windows).
rem
rem  It installs what is missing the first time, builds the app, starts the
rem  server and opens the browser. Close the window, or press Ctrl-C, to stop.
rem
setlocal
cd /d "%~dp0"

rem  A .bat cannot have an icon, so the first run makes a shortcut beside it,
rem  "The Long Table", with the game's icon (assets\icon.ico). Double-click
rem  that from then on, or pin it to Start. If this fails, nothing else does.
if not exist "%~dp0The Long Table.lnk" if exist "%~dp0assets\icon.ico" (
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$s = (New-Object -ComObject WScript.Shell).CreateShortcut('%~dp0The Long Table.lnk'); $s.TargetPath = '%~f0'; $s.WorkingDirectory = '%~dp0'; $s.IconLocation = '%~dp0assets\icon.ico'; $s.Save()" >nul 2>nul
  if exist "%~dp0The Long Table.lnk" (
    echo.
    echo   Made a shortcut with the game's icon: "The Long Table", next to this file.
  )
)

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js is not installed.
  echo   Get the LTS version from https://nodejs.org, then double-click this again.
  echo.
  pause
  exit /b 1
)

if not exist node_modules (
  echo.
  echo   First run - installing what the game needs. This takes a minute.
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo   That install did not finish. The message above says why.
    pause
    exit /b 1
  )
)

echo.
echo   Building...
echo.
call npm run build
if errorlevel 1 (
  echo.
  echo   The build failed. The message above says why.
  pause
  exit /b 1
)

if "%PORT%"=="" set PORT=5173
start "" "http://localhost:%PORT%"
node server\server.js
