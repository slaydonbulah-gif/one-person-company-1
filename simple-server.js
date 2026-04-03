const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;
const baseDir = path.join(__dirname, 'one-person-company', 'public');

const server = http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/static/ltdhk.html' : req.url;
  filePath = path.join(baseDir, filePath);
  
  console.log(`Request: ${req.url} -> ${filePath}`);
  
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('File not found');
      return;
    }
    
    const ext = path.extname(filePath);
    const contentType = {
      '.html': 'text/html',
      '.js': 'application/javascript',
      '.css': 'text/css'
    }[ext] || 'text/plain';
    
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
  console.log(`Serving files from: ${baseDir}`);
});