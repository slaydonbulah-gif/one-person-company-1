const fs = require('fs');
const path = require('path');

// 用户消息内容 (从剪贴板或手动输入)
// 这里需要粘贴用户的消息内容，但作为AI我无法直接获取
// 所以我会创建占位符文件，稍后手动填充

const desktop = path.join(require('os').homedir(), 'Desktop');

// 创建4个空的HTML文件
const files = [
  { name: '角色市场.html', content: '<!-- 角色市场HTML内容将在这里 -->' },
  { name: '本地知识库.html', content: '<!-- 本地知识库HTML内容将在这里 -->' },
  { name: '我的公司.html', content: '<!-- 我的公司HTML内容将在这里 -->' },
  { name: '控制面板.html', content: '<!-- 控制面板HTML内容将在这里 -->' }
];

files.forEach(file => {
  const filePath = path.join(desktop, file.name);
  fs.writeFileSync(filePath, file.content, 'utf8');
  console.log(`Created: ${filePath}`);
});

console.log('Please manually copy the HTML content into these files.');