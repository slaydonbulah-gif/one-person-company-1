const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  let filePath;
  
  // 路由处理
  if (req.url === '/' || req.url === '/test-iframe.html') {
    filePath = path.join(__dirname, 'public', 'static', 'test-iframe.html');
  } else {
    filePath = path.join(__dirname, 'public', 'static', req.url);
  }
  
  // 确保文件存在
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('File not found: ' + req.url);
    return;
  }
  
  // 设置正确的MIME类型
  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon'
  };
  
  const contentType = mimeTypes[ext] || 'text/plain';
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Server error');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    }
  });
});

const PORT = 8081;
server.listen(PORT, () => {
  console.log(`Static file server running on http://localhost:${PORT}`);
  console.log('Available interfaces:');
  console.log('- http://localhost:8081/test-iframe.html (All interfaces)');
  console.log('- http://localhost:8081/ltdhk.html (Chat)');
  console.log('- http://localhost:8081/kzmb.html (Control Panel)');
  console.log('- http://localhost:8081/bdzsk.html (Knowledge Base)');
  console.log('- http://localhost:8081/jdgl.html (Node Management)');
  console.log('- http://localhost:8081/sjfx.html (Data Analysis)');
  console.log('- http://localhost:8081/zdhgzl.html (Workflow)');
});