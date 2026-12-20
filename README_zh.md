# retrieve-kit-nodejs

一个带进度条的下载库。（Node.js 版本）

## 信息

这是一个带进度条的文件下载库，使用Node.js编写，轻量且单文件，适合简单的CLI应用。

## 安装

在该项目中添加依赖：

```bash
npm install retrieve-kit
yarn add retrieve-kit #或者用Yarn
```

## 使用方法

在你的项目中导入库：

```javascript
const retrieve_kit=require('retrieve-kit');
import 'retrieve-kit'; //或者以模块形式
```

之后，使用`downloadFile`函数来下载文件：

```javascript
retrieve_kit.downloadFile('https://example.com/file.zip', './file.zip')
  .then(() => console.log('\nDone'))
  .catch(e => console.error(e));
```

## 使用依赖

| 包名 | 最新版本 | 描述 |
| :-----: | :-----: | :-----: |
| [`axios`](https://www.npmjs.com/package/axios) | ![latest](https://img.shields.io/npm/v/axios) | 流式下载 |
| [`progress`](https://www.npmjs.com/package/progress) | ![latest](https://img.shields.io/npm/v/progress) | 进度条库 |

## 开源许可

使用[MIT许可证](https://choosealicense.com/zh/licenses/mit/)。
