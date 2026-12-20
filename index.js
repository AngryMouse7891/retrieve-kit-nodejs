const axios = require('axios');
const fs = require('fs');
const path = require('path');
const ProgressBar = require('progress');

// 格式化字节大小
function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function downloadFile(url, dest) {
  const { data, headers } = await axios({
    url,
    method: 'GET',
    responseType: 'stream'
  });
  const total = Number(headers['content-length']);

  // 速率计算相关变量
  let downloaded = 0;
  let lastTime = Date.now();
  let lastDownloaded = 0;
  const startTime = Date.now();
  let currentSpeed = '0 B/s';
  let avgSpeed = '0 B/s';

  const bar = new ProgressBar(':elapsed s [:bar] :percent | SPD: :speed | AVG: :avgspeed', {
    width: 40,
    total,
    complete: '█',
    incomplete: '░'
  });

  const stream = fs.createWriteStream(dest);
  
  data.on('data', (chunk) => {
    downloaded += chunk.length;
    
    // 每0.5秒计算一次速率
    const now = Date.now();
    const timeDiff = (now - lastTime) / 1000;
    if (timeDiff >= 0.5) {
      const bytesDiff = downloaded - lastDownloaded;
      const instantSpeed = bytesDiff / timeDiff;
      const totalElapsed = (now - startTime) / 1000;
      
      currentSpeed = formatBytes(instantSpeed) + '/s';
      avgSpeed = totalElapsed > 0 ? formatBytes(downloaded / totalElapsed) + '/s' : '0 B/s';
      
      lastTime = now;
      lastDownloaded = downloaded;
    }
    
    // 通过tokens传入自定义速率
    bar.tick(chunk.length, {
      speed: currentSpeed,
      avgspeed: avgSpeed
    });
  });
  
  data.pipe(stream);

  return new Promise((resolve, reject) => {
    stream.on('finish', () => {
      const totalTime = (Date.now() - startTime) / 1000;
      const finalAvgSpeed = totalTime > 0 ? formatBytes(downloaded / totalTime) + '/s' : '0 B/s';
      console.log(`\n下载完成! 文件大小: ${formatBytes(downloaded)}, 平均速度: ${finalAvgSpeed}`);
      resolve();
    });
    stream.on('error', reject);
  });
}

module.exports = {
  downloadFile
};
