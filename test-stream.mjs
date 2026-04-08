import { OpenClawClient } from 'openclaw-node';

const GATEWAY_URL = 'ws://127.0.0.1:18789';
const TOKEN = 'clawx-44eabb15036abeea5a48af9c2bfe9b80';

async function testStream() {
  console.log('🔌 正在连接网关...');
  
  const client = new OpenClawClient({
    url: GATEWAY_URL,
    token: TOKEN,
  });

  try {
    await client.connect();
    console.log('✅ 连接成功！');

    console.log('🚀 测试流式聊天...');
    
    // 尝试使用 chat 方法（应该是流式）
    const stream = client.chat('你好，请简单介绍你自己', {
      sessionKey: 'test-stream-session',
      agentId: 'main'
    });
    
    console.log('📡 开始接收流式响应...');
    
    let chunkCount = 0;
    for await (const chunk of stream) {
      chunkCount++;
      console.log(`📦 第 ${chunkCount} 个块:`, JSON.stringify(chunk, null, 2));
      
      // 检查块类型
      if (chunk.type === 'text') {
        console.log(`📝 文本内容: "${chunk.text}"`);
      } else if (chunk.type === 'tool_use') {
        console.log(`🛠️ 工具调用: ${chunk.name}`, chunk.parameters);
      } else if (chunk.type === 'tool_result') {
        console.log(`✅ 工具结果:`, chunk.text || chunk.result);
      } else if (chunk.type === 'done') {
        console.log('🏁 流式响应完成');
      } else {
        console.log('❓ 未知块类型:', chunk.type);
      }
    }
    
    console.log(`🎯 总共收到 ${chunkCount} 个块`);
    
    await client.disconnect();
    console.log('👋 已断开连接');
  } catch (err) {
    console.error('❌ 错误:', err.message);
    if (err.details) console.error('详情:', err.details);
    console.error('堆栈:', err.stack);
  }
}

testStream();