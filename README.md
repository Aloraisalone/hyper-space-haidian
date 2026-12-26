# Hyper Dimension · 海淀外国语

**海淀版作者与维护者**  [Aloraisalone](https://github.com/Aloraisalone)

在像素校园里穿过南旱河，沿校园桥前往南岸教学区。海淀版包含 26 栋建筑和 33 个可选地点，支持步行、导览、地点图鉴和校园接待。

本项目经原作者授权复用 Hyper Dimension-UW v0.11.3 的前后端。海淀校区按 2018 年校园示意图和公开资料复原，建筑尺度与植被包含美术推定，未获学校官方认证。

## 本地预览

安装 Node.js 22.13 或更高版本，在仓库根目录运行以下命令。

```sh
npm --prefix base ci --ignore-scripts --no-audit --no-fund
npm start
```

打开 [本地校园](http://127.0.0.1:4290/)，选择人物后用方向键或 WASD 步行。游客模式无需配置模型密钥。

## 构建与验证

运行 `npm run build` 重建地图和图鉴，再运行 `npm test` 和 `npm run verify`。使用 Python 3 的机器还可通过 `npm run photos:publish` 离线核验实拍并重建照片清单。

## 资料

- [校园布局与资料边界](docs/HAIDIAN-SOURCES.md)
- [逐栋建筑复原记录](docs/HAIDIAN-ARCHITECTURE.md)
- [实拍来源与署名](docs/HAIDIAN-PHOTOS.md)
- [来源与授权说明](LICENSES.md)

## 许可证

项目自有代码和原创素材采用 [MIT 许可证](LICENSE)。Base、第三方组件、实拍照片和外部资料保留各自的许可及署名，详见[来源与许可](LICENSES.md)。
