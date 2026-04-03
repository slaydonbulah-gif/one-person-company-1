import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

const server = createServer(async (req, res) => {
  try {
    // 处理根路径
    let filePath = req.url === '/' ? '/index.html' : req.url;
    
    // 构建完整文件路径
    const fullPath = join(__dirname, 'dist', filePath);
    
    // 读取文件
    const data = await readFile(fullPath);
    
    // 设置Content-Type
    const ext = extname(filePath);
    const contentType = mimeTypes[ext] || 'text/plain';
    res.setHeader('Content-Type', contentType);
    
    // 发送文件内容
    res.statusCode = 200;
    res.end(data);
  } catch (error) {
    // 文件不存在
    res.statusCode = 404;
    res.end('File not found');
  }
});

server.listen(PORT, () => {
  console.log(`Static server running at http://localhost:${PORT}`);
  console.log('Serving files from:', join(__dirname, 'dist'));
});