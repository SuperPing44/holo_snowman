@echo off
rem Event start: local server + Edge app window, relaunched whenever it closes.
rem Put a shortcut to this file into shell:startup. Run `npm ci` and
rem `npm run build` once beforehand; this script builds nothing.
setlocal
cd /d "%~dp0"

set PORT=8137
set URL=http://localhost:%PORT%/
set PROFILE=%~dp0.edge-profile
set EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe
if not exist "%EDGE%" set EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe

rem Start the server unless one is already answering.
curl -sf %URL%api/health >nul 2>&1 || start "Holo Snowman server" /min node server\server.ts

:wait_server
curl -sf %URL%api/health >nul 2>&1 && goto edge_loop
timeout /t 1 /nobreak >nul
goto wait_server

:edge_loop
"%EDGE%" --app=%URL% --no-first-run --no-default-browser-check --disable-background-mode --user-data-dir="%PROFILE%"
timeout /t 2 /nobreak >nul
goto edge_loop
