const http = require('http');

const endpoints = [
  '/health',
  '/api/status',
  '/api/health',
  '/v1/status',
  '/status'
];

console.log('🔍 探测OpenClaw API端点...');
console.log('基础URL: http://127.0.0.1:18789');

let tested = 0;
let found = 0;

function testEndpoint(endpoint) {
  return new Promise((resolve) => {
    const url = `http://127.0.0.1:18789${endpoint}`;
    
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        tested++;
        const isJson = res.headers['content-type']?.includes('application/json');
        console.log(`\n${endpoint}: ${res.statusCode} ${isJson ? '✅ JSON' : '📄 HTML/其他'}`);
        
        if (isJson && data.length < 500) {
          console.log('数据:', data);
          found++;
        }
        resolve({ endpoint, statusCode: res.statusCode, isJson, data });
      });
    });
    
    req.on('error', (err) => {
      tested++;
      console.log(`\n${endpoint}: ❌ ${err.message}`);
      resolve({ endpoint, error: err.message });
    });
    
    req.setTimeout(3000, () => {
      req.destroy();
      tested++;
      console.log(`\n${endpoint}: ⏰ 超时`);
      resolve({ endpoint, error: 'timeout' });
    });
  });
}

async function runAllTests() {
  console.log(`开始测试 ${endpoints.length} 个端点...\n`);
  
  for (const endpoint of endpoints) {
    await testEndpoint(endpoint);
    await new Promise(resolve => setTimeout(resolve, 100)); // 避免请求过快
  }
  
  console.log('\n========================');
  console.log(`测试完成: ${tested}个端点, ${found}个JSON API`);
  
  if (found === 0) {
    console.log('⚠️ 未发现JSON API端点，可能需要查看OpenClaw文档');
    console.log('📖 文档: https://docs.openclaw.ai/api/gateway');
  } else {
    console.log('✅ 发现可用API端点，可以开始集成开发！');
  }
}

runAllTests();