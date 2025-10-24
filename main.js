const os = require('os');

function monitorResources(){
    console.clear();
    const now = new Date().toLocaleDateString();

    console.log(`\n ======RESOURCE MONITOR========= ${now}`);

    const cpus = os.cpus();
    console.log(`\n CPU cores: ${cpus.length}`);

    const cpuUsage = cpus.map((cpu, index)=>{
        const total = Object.values(cpu.times).reduce((acc, tv) => acc + tv, 0);
        const idle = cpu.times.idle;
        const usage = ((total - idle) / total * 100).toFixed(1);
        return `Core ${index}: ${usage}% used`;
    });

console.log(cpuUsage.join(os.EOL));

const totalMem = os.totalmem();
const freeMem = os.freemem();
const usedMem = totalMem - freeMem ;

//Memory Usage
  console.log('\nMemory Usage:');
  console.log(`Total: ${formatBytes(totalMem)}`);
  console.log(`Used: ${formatBytes(usedMem)} (${(usedMem / totalMem * 100).toFixed(1)}%)`);
  console.log(`Free: ${formatBytes(freeMem)} (${(freeMem / totalMem * 100).toFixed(1)}%)`);
//System Uptime
  console.log(`\n system uptime: ${formatUptime(os.uptime())}`);
//Process Info
console.log('\n Process Information:');
console.log(`PID: ${process.pid}`);
  console.log(`Memory Usage: ${formatBytes(process.memoryUsage().rss)}`);
  console.log(`User: ${os.userInfo().username}`);
}

function formatBytes(bytes){
  const size = ['bytes', 'KB', 'MB', 'GB', 'TB'];

  if(bytes === 0 ){
    return '0 bytes';
  }
  const i = parseInt(Math.floor(Math.log(bytes)/Math.log(1024))); 
  return `${(bytes/ Math.pow(1024, i)).toFixed(2)} ${size[i]}`; 
}

function formatUptime(seconds) {
  const days = Math.floor(seconds / (60 * 60 * 24));
  const hours = Math.floor((seconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((seconds % (60 * 60)) / 60);
  const secs = Math.floor(seconds % 60);

  return `${days}d ${hours}h ${minutes}m ${secs}s`;
}

monitorResources();
const intervalId = setInterval(monitorResources, 10000);

console.log('Monitor will run for 1 hour.....');
setTimeout(()=>{
    clearInterval(intervalId);
    console.log('\n Resource monitoring stopped.')
}, 3600000);

//(xresolution * yresolution* bits/px )/ 8* 1024*1024