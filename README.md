# retrieve-kit-nodejs

A downloader library with progress bar. (Node.js Version)

## Info

This is a file download library with a progress bar, written in Node.js. It is lightweight and consists of a single file, making it suitable for simple CLI applications.

## Installation

Add the dependency to your project:

```bash
npm install retrieve-kit
yarn add retrieve-kit # Or use Yarn
```

## Usage

Import the library into your project:

```javascript
const retrieve_kit = require('retrieve-kit');
import 'retrieve-kit'; // Or as a module
```

Then, use the `downloadFile` function to download a file:

```javascript
retrieve_kit.downloadFile('https://example.com/file.zip', './file.zip')
  .then(() => console.log('\nDone'))
  .catch(e => console.error(e));
```

## Dependencies

| Package Name | Latest Version | Description |
| :-----: | :-----: | :-----: |
| [`axios`](https://www.npmjs.com/package/axios) | ![latest](https://img.shields.io/npm/v/axios) | Streaming Downloads |
| [`progress`](https://www.npmjs.com/package/progress) | ![latest](https://img.shields.io/npm/v/progress) | Progress bar library |

## Open-Source License

Licensed under the [MIT License](https://choosealicense.com/licenses/mit/).
