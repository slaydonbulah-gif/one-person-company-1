const fs = require('fs');
const path = require('path');

console.log('开始替换133个角色的头像...');

const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let content = fs.readFileSync(myCompanyPath, 'utf8');

// 职业头像池 - 使用更专业的照片服务
const avatarPool = [
  // 商业专业人士
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop&crop=face',
  
  // 技术专业人士
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=face',
  
  // 创意专业人士
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=400&h=400&fit=crop&crop=face',
  
  // 管理和领导
  'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1485217988980-11786ced9454?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=400&h=400&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=400&h=400&fit=crop&crop=face'
];

console.log(`头像池: ${avatarPool.length} 个专业照片`);

// 查找并替换所有image字段
let replacedCount = 0;
let currentIndex = 0;

// 匹配模式: image: 'https://api.dicebear.com/...'
const dicebearPattern = /image:\s*'https:\/\/api\.dicebear\.com\/[^']*'/g;

const newContent = content.replace(dicebearPattern, (match) => {
  const avatarIndex = currentIndex % avatarPool.length;
  const newAvatar = avatarPool[avatarIndex];
  currentIndex++;
  replacedCount++;
  return `image: '${newAvatar}'`;
});

if (replacedCount === 0) {
  console.log('警告: 未找到DiceBear头像URL，尝试其他模式...');
  
  // 尝试更通用的匹配模式
  const genericPattern = /image:\s*'https:\/\/[^']*'/g;
  const genericNewContent = content.replace(genericPattern, (match) => {
    const avatarIndex = currentIndex % avatarPool.length;
    const newAvatar = avatarPool[avatarIndex];
    currentIndex++;
    replacedCount++;
    return `image: '${newAvatar}'`;
  });
  
  if (replacedCount > 0) {
    content = genericNewContent;
  }
} else {
  content = newContent;
}

if (replacedCount === 0) {
  console.error('错误: 未找到任何image字段');
  process.exit(1);
}

// 备份原文件
const backupPath = myCompanyPath + '.backup_before_avatar_replace_' + Date.now();
fs.writeFileSync(backupPath, content);
console.log(`备份保存到: ${backupPath}`);

// 写入新内容
fs.writeFileSync(myCompanyPath, content);
console.log(`✅ 已替换 ${replacedCount} 个头像`);
console.log(`✅ 使用 ${avatarPool.length} 个专业照片循环分配`);

// 验证替换结果
const avatarCount = (content.match(/image:\s*'https:\/\/images\.unsplash\.com/g) || []).length;
console.log(`验证: 找到 ${avatarCount} 个Unsplash头像`);

const totalImages = (content.match(/image:\s*'https:\/\//g) || []).length;
console.log(`总image字段数: ${totalImages}`);

console.log('\n🎯 头像替换完成！');
console.log('请重启Vite服务器并检查页面: http://127.0.0.1:5175/#agents');