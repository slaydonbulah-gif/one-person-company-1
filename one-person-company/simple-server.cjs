const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8081;

// MIME类型映射
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  try {
    // 处理根路径
    let filePath = req.url === '/' ? '/index.html' : req.url;
    
    // 构建完整文件路径
    const fullPath = path.join(__dirname, filePath);
    
    // 检查文件是否存在
    if (!fs.existsSync(fullPath)) {
      res.statusCode = 404;
      res.end('File not found');
      return;
    }
    
    // 读取文件
    const data = fs.readFileSync(fullPath);
    
    // 设置Content-Type
    const ext = path.extname(filePath);
    const contentType = mimeTypes[ext] || 'text/plain';
    res.setHeader('Content-Type', contentType);
    
    // 发送文件内容
    res.statusCode = 200;
    res.end(data);
  } catch (error) {
    console.error('Server error:', error);
    res.statusCode = 500;
    res.end('Internal server error');
  }
});

server.listen(PORT, () => {
  console.log(`Static server running at http://localhost:${PORT}`);
  console.log('Serving files from:', __dirname);
});