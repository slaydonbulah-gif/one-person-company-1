import { OpenClawClient } from 'openclaw-node';

const GATEWAY_URL = 'ws://127.0.0.1:18789'; // 正确端口
const TOKEN = 'clawx-44eabb15036abeea5a48af9c2bfe9b80';

async function test() {
  console.log('🔌 正在连接网关...', GATEWAY_URL);
  
  const client = new OpenClawClient({
    url: GATEWAY_URL,
    token: TOKEN,
    autoReconnect: false, // 禁用自动重连以便调试
    // 尝试不同的客户端配置
    client: {
      id: 'openclaw-web', // 尝试可能的预定义ID
      displayName: '一人公司平台',
      version: '0.5.0',
      platform: 'web',
      mode: 'operator' // 或 'user'
    }
  });

  // 添加事件监听器查看握手过程
  client.on('connect', () => console.log('📡 SDK: connect 事件'));
  client.on('close', () => console.log('📡 SDK: close 事件'));
  client.on('error', (err) => console.log('📡 SDK: error 事件', err));
  client.on('message', (msg) => console.log('📡 SDK: message 事件', msg));

  try {
    console.log('⏳ 正在连接...');
    await client.connect();
    console.log('✅ 连接成功！');
    
    // 检查连接状态
    console.log('🔍 连接状态:', client.connected);
    
    // 发送一条测试消息
    console.log('💬 发送消息: ping');
    const response = await client.chatSync('ping', { 
      sessionKey: 'test-session',
      agentId: 'main'
    });
    console.log('🤖 AI 回复:', response);

    await client.disconnect();
    console.log('👋 已断开连接');
  } catch (err) {
    console.error('❌ 错误:', err.message);
    console.error('❌ 完整错误:', err);
    if (err.details) console.error('详情:', err.details);
    if (err.stack) console.error('堆栈:', err.stack);
  }
}

test();