# 海淀公开版开发交接

本版基于海淀 v1.1.2。UW v0.11.3 的前后端与 538 个 Base 文件保留，UW 校园地图、照片、旧建筑渲染、地形文件及启动入口已经移除。上游功能和美术审计记录描述当时的版本。当前运行入口为 `node server.mjs`，默认仅供本地预览。

## 2026-12-28 公开版验证

macOS、Node.js 24.14.1。执行 `npm run photos:publish`、`npm run build`、`npm test` 和 `npm run verify`。69 项回归通过，覆盖 33 张图鉴的文件摘要、场景和实拍目录、66 条路线及 28 个颜色和深度文件。A2A 服务提供方链接使用稳定仓库 ID。部署模板已静态核对独立端口、卷和命名空间。未重跑 Docker 五服务、真实模型或浏览器验收。

使用 `node scripts/verify-source.mjs` 校验公开文件。主 README 的图片使用固定提交地址，更新图片时需同步检查链接。

## 2026-12-24 本地验证

Node.js 24.14.1，macOS。使用锁文件安装 Base 依赖，执行 `npm run photos:publish`、`npm run build`、`npm run verify` 和 `npm test`。清理后 67 项回归通过，66 条路线和 28 个颜色、深度文件通过。照片来自海淀校区，27 个文件对应 29 张地点卡，另有 4 张卡待补。旧版功能审计及原生实例记录仅供追溯。本轮未重跑原生五服务、真实模型或用户验收。

## 维护

- 地图和建筑修改后同时构建颜色与深度，复核路线和图鉴。所有学校资料按公开来源维护。
- 照片工具优先使用 Python 3，照片及源码清单固定为 CRLF，与原交付的逐字节校验保持一致。
- 使用 `python3 scripts/pack-haidian.py --source-manifest` 更新清单，随后执行 `node scripts/verify-source.mjs`。打包前检查输入，不包含运行数据、密钥、依赖缓存和个人文件。
- 使用独立服务命名空间、凭据和数据卷。未提供学校正式部署配置。
