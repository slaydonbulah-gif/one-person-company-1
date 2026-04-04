// 测试OpenClaw SDK
import { OpenClawClient } from 'openclaw-node';

async function test() {
  console.log('🚀 开始测试OpenClaw SDK...');
  
  try {
    const client = new OpenClawClient({ 
      url: 'ws://127.0.0.1:18789',
      token: 'clawx-44eabb15036abeea5a48af9c2bfe9b80',
      autoReconnect: true,
      maxReconnectAttempts: 3
    });
    
    console.log('正在连接...');
    await client.connect();
    console.log('✅ 连接成功');
    
    // 测试简单消息
    console.log('发送测试消息: "测试"');
    const response = await client.chatSync('测试');
    
    console.log('✅ 收到回复:');
    console.log('回复长度:', response?.length || 0);
    console.log('回复内容:', response || '(空)');
    
    await client.disconnect();
    console.log('断开连接');
    
  } catch (error) {
    console.error('❌ 测试失败:', error);
    console.error('错误详情:', error.message);
  }
}

test();