# 虚拟海水缸造景模拟器

一个纯前端的海缸造景小工具，可快速模拟石头、珊瑚、海草、海葵布局，支持拖拽和参数调整。

## 快速打开（推荐）

- Windows：双击 `start.bat`
- macOS / Linux：在终端执行 `./start.sh`

脚本会优先尝试启动本地服务并打开 `http://localhost:8000`。
如果你电脑里没有 Python，脚本会自动退回到直接打开 `index.html`。

---

## 你刚才遇到的问题说明

你看到这段：

```bat
if %ERRORLEVEL%==0 (
  set PYTHON_BIN=py -3
) else (
  echo 未找到 Python。请先安装 Python 3 后重试。
  pause
  exit /b 1
)
```

说明当时脚本在检测 Python。现在已改成：

1. 若找到 Python：正常启动本地服务。
2. 若没找到 Python：自动打开 `index.html`，不再直接报错退出。

---

## 手动方式（如果你想自己操作）

### Windows（PowerShell）

```powershell
cd /workspace/chatGPT
py -3 -m http.server 8000
```

浏览器打开：`http://localhost:8000`

### macOS / Linux

```bash
cd /workspace/chatGPT
python3 -m http.server 8000
```

浏览器打开：`http://localhost:8000`

停止服务：在终端按 `Ctrl + C`。

## 功能

- 一键添加四类造景组件。
- 拖拽调整位置，双击删除单个组件。
- 光照强度调节（亮度 + 饱和度）。
- 水流强度调节（轻微摆动动画）。
- 随机造景与清空按钮。
