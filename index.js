const axios = require('axios');
const fs = require('fs');
const path = require('path');
const ProgressBar = require('progress');

async function downloadFile(url, dest) {
  const { data, headers } = await axios({
    url,
    method: 'GET',
    responseType: 'stream'
  });
  const total = Number(headers['content-length']);

  const bar = new ProgressBar('[:elapsed s] |:bar| :percent :etas ', {
    width: 40,
    total
  });

  const stream = fs.createWriteStream(dest);
  data.on('data', (chunk) => bar.tick(chunk.length));
  data.pipe(stream);

  return new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

module.exports = {
  downloadFile
};
