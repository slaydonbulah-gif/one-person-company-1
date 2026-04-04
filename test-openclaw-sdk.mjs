import { OpenClawClient } from 'openclaw-node';

const GATEWAY_URL = 'ws://127.0.0.1:18790';
const TOKEN = 'clawx-44eabb15036abeea5a48af9c2bfe9b80'; // 与你的配置文件一致

async function test() {
  console.log('🔌 正在连接网关...');
  const client = new OpenClawClient({
    url: GATEWAY_URL,
    token: TOKEN,
  });

  try {
    await client.connect();
    console.log('✅ 连接成功！');

    // 发送一条测试消息
    console.log('💬 发送消息: ping');
    const response = await client.chatSync('ping', { sessionKey: 'test-session' });
    console.log('🤖 AI 回复:', response);

    await client.disconnect();
    console.log('👋 已断开连接');
  } catch (err) {
    console.error('❌ 错误:', err.message);
    if (err.details) console.error('详情:', err.details);
  }
}

test();