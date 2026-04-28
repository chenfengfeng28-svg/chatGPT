@echo off
setlocal

cd /d "%~dp0"
set PORT=%1
if "%PORT%"=="" set PORT=8000

set "PYTHON_CMD="
where python >nul 2>nul
if %ERRORLEVEL%==0 (
  set "PYTHON_CMD=python"
) else (
  where py >nul 2>nul
  if %ERRORLEVEL%==0 (
    set "PYTHON_CMD=py -3"
  )
)

if "%PYTHON_CMD%"=="" (
  echo 未找到 Python，改为直接打开 index.html（部分浏览器可能限制本地文件脚本）。
  start "" "%cd%\index.html"
  pause
  exit /b 0
)

echo 正在启动本地服务: http://localhost:%PORT%
echo 停止服务请在此窗口按 Ctrl + C
start "" "http://localhost:%PORT%"
call %PYTHON_CMD% -m http.server %PORT%
