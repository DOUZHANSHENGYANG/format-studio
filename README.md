# 格式工坊 (Format Studio)

一款 Windows 绿色便携桌面应用，支持多种格式的文本格式化。

基于 **Tauri v2** + **React** + **TypeScript** 构建。

## 支持的格式

JSON、XML、SQL、YAML、TOML、CSV、HTML、CSS、JavaScript、TypeScript、Markdown、纯文本

## 功能特性

- 真正的 AST 级格式化（基于 Prettier、sql-formatter、js-yaml 等成熟库）
- Claude 设计系统（暖色调美学）
- 自定义窗口标题栏（无系统默认边框）
- 暗色/亮色主题切换
- 中文/英文界面切换
- 绿色便携（数据存储在 exe 同级目录）
- 文件拖拽打开 + 保存
- 剪贴板集成

## 开发

```bash
pnpm install
pnpm tauri dev
```

## 构建

```bash
pnpm tauri build
```

产物在 `src-tauri/target/release/bundle/` 目录下。

## 下载

前往 [Releases](https://github.com/DOUZHANSHENGYANG/format-studio/releases) 页面下载最新版本：

- `Format Studio_0.1.0_x64-setup.exe` — NSIS 安装包（推荐普通用户使用）
- `Format Studio_0.1.0_portable.exe` — 绿色便携版（放到任意文件夹直接运行，免安装）

## 协议

MIT License
