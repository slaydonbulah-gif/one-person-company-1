const fs = require('fs');
const path = require('path');

console.log('开始替换为卡通职业头像...');

const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let content = fs.readFileSync(myCompanyPath, 'utf8');

// DiceBear 卡通风格选项（避免侵权，专业卡通形象）
const dicebearStyles = [
  'bottts',      // 机器人风格 - 专业、中性
  'lorelei',     // 多彩插图风格 - 友好、现代
  'croodles',    // 简单涂鸦风格 - 简洁、创意
  'micah',       // 可爱人物风格 - 亲和力强
  'identicon'    // 几何标识风格 - 专业、抽象
];

console.log(`可用卡通风格: ${dicebearStyles.join(', ')}`);

// 匹配模式: image: 'https://images.unsplash.com/...'
const unsplashPattern = /image:\s*'https:\/\/images\.unsplash\.com\/[^']*'/g;

// 为每个角色生成不同的卡通头像
let replacedCount = 0;
let currentStyleIndex = 0;

// 创建更专业的颜色方案
const colorSchemes = [
  '65c9ff', '3b82f6', '10b981', '8b5cf6', 'ec4899',  // 技术蓝/绿/紫/粉
  'f59e0b', '84cc16', '06b6d4', '6366f1', '8b5cf6',  // 橙/青/靛/紫
  'ef4444', '14b8a6', 'f97316', 'a855f7', '0ea5e9'   // 红/青绿/橙/紫/蓝
];

const newContent = content.replace(unsplashPattern, (match) => {
  // 选择风格
  const style = dicebearStyles[currentStyleIndex % dicebearStyles.length];
  const color = colorSchemes[replacedCount % colorSchemes.length];
  
  // 为每个角色生成不同的种子
  const seed = `role_${replacedCount}_${style}_${Date.now()}`;
  
  // 构建DiceBear URL - 更专业的参数
  const newAvatar = `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}&backgroundColor=${color}&backgroundType=gradientLinear&radius=20`;
  
  currentStyleIndex++;
  replacedCount++;
  
  return `image: '${newAvatar}'`;
});

if (replacedCount === 0) {
  console.log('警告: 未找到Unsplash头像URL，尝试其他模式...');
  
  // 尝试更通用的匹配模式
  const genericPattern = /image:\s*'https:\/\/[^']*'/g;
  const genericNewContent = content.replace(genericPattern, (match) => {
    const style = dicebearStyles[currentStyleIndex % dicebearStyles.length];
    const color = colorSchemes[replacedCount % colorSchemes.length];
    const seed = `role_${replacedCount}_${style}_${Date.now()}`;
    const newAvatar = `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}&backgroundColor=${color}&backgroundType=gradientLinear&radius=20`;
    
    currentStyleIndex++;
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
const backupPath = myCompanyPath + '.backup_before_cartoon_replace_' + Date.now();
fs.writeFileSync(backupPath, content);
console.log(`备份保存到: ${backupPath}`);

// 写入新内容
fs.writeFileSync(myCompanyPath, content);
console.log(`✅ 已替换 ${replacedCount} 个头像`);
console.log(`✅ 使用 ${dicebearStyles.length} 种卡通风格循环分配`);

// 验证替换结果
const dicebearCount = (content.match(/image:\s*'https:\/\/api\.dicebear\.com/g) || []).length;
console.log(`验证: 找到 ${dicebearCount} 个DiceBear卡通头像`);

const totalImages = (content.match(/image:\s*'https:\/\//g) || []).length;
console.log(`总image字段数: ${totalImages}`);

console.log('\n🎨 卡通职业头像替换完成！');
console.log('风格说明:');
console.log('- bottts: 机器人风格，专业中性');
console.log('- lorelei: 多彩插图，友好现代');
console.log('- croodles: 简单涂鸦，简洁创意');
console.log('- micah: 可爱人物，亲和力强');
console.log('- identicon: 几何标识，专业抽象');

console.log('\n请重启Vite服务器并检查页面: http://127.0.0.1:5175/#agents');