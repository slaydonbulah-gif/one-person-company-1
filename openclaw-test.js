const http = require('http');

console.log('📡 测试OpenClaw网关连接...');
console.log('目标: http://127.0.0.1:18789/status');

const req = http.get('http://127.0.0.1:18789/status', (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('✅ 连接成功！HTTP状态码:', res.statusCode);
    console.log('响应数据:', data);
    process.exit(0);
  });
});

req.on('error', (err) => {
  console.error('❌ 连接失败:', err.message);
  
  // 尝试备选端口
  console.log('尝试备选端口 18790...');
  const req2 = http.get('http://127.0.0.1:18790/status', (res2) => {
    console.log('✅ 备选网关连接成功！端口: 18790');
    process.exit(0);
  });
  
  req2.on('error', (err2) => {
    console.error('❌ 所有连接尝试失败');
    console.log('建议: 运行 openclaw gateway status 检查网关状态');
    process.exit(1);
  });
});

// 设置超时
req.setTimeout(5000, () => {
  console.error('⏰ 连接超时 (5秒)');
  req.destroy();
  process.exit(1);
});