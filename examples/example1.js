const retrieve_kit=require('../index.js');


retrieve_kit.downloadFile('https://ghproxy.io/github.com/MRTangwin8/TheGodBBSLauncher/releases/download/v0.4.3/GodBBSLauncher_0.4.3_x64-setup.exe', './GodBBSLauncher_0.4.3_x64-setup.exe')
  .then(() => console.log('\nDone!!!!1111!! :)'))
  .catch(e => console.error(e));
