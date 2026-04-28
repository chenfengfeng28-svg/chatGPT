#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

PORT="${1:-8000}"
URL="http://localhost:${PORT}"

open_url() {
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$1" >/dev/null 2>&1 || true
  elif command -v open >/dev/null 2>&1; then
    open "$1" >/dev/null 2>&1 || true
  fi
}

if command -v python3 >/dev/null 2>&1; then
  PYTHON_BIN="python3"
elif command -v python >/dev/null 2>&1; then
  PYTHON_BIN="python"
else
  echo "未找到 Python，改为直接打开 index.html（部分浏览器可能限制本地文件脚本）。"
  open_url "file://${SCRIPT_DIR}/index.html"
  exit 0
fi

echo "正在启动本地服务: ${URL}"
echo "停止服务请按 Ctrl + C"
open_url "${URL}"

exec "${PYTHON_BIN}" -m http.server "${PORT}"
