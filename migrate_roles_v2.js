const fs = require('fs');
const path = require('path');

console.log('开始迁移角色数据...');

// 读取RoleMarket.tsx
const roleMarketPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'RoleMarket.tsx');
const content = fs.readFileSync(roleMarketPath, 'utf8');

// 找到roles数组的开始和结束
const startMarker = 'const roles = [';
const start = content.indexOf(startMarker);
if (start === -1) {
  console.error('错误：找不到roles数组');
  process.exit(1);
}

// 找到数组结束的']'，考虑嵌套
let bracketCount = 0;
let pos = start + startMarker.length;
let end = -1;

for (let i = pos; i < content.length; i++) {
  const ch = content[i];
  if (ch === '[') bracketCount++;
  if (ch === ']') {
    if (bracketCount === 0) {
      end = i;
      break;
    }
    bracketCount--;
  }
}

if (end === -1) {
  console.error('错误：找不到数组结束');
  process.exit(1);
}

const rolesText = content.substring(start + startMarker.length, end);
console.log(`提取数组文本长度: ${rolesText.length} 字符`);

// 简单的转换：移除icon和color字段，重命名avatar为image
let convertedText = rolesText
  .replace(/icon:\s*'[^']*',\s*/g, '')
  .replace(/color:\s*'[^']*',\s*/g, '')
  .replace(/avatar:/g, 'image:')
  .replace(/\s*\/\/.*$/gm, ''); // 移除行尾注释

// 计算角色数量（通过统计id字段）
const roleCount = (convertedText.match(/id:/g) || []).length;
console.log(`检测到 ${roleCount} 个角色`);

// 读取MyCompany.tsx
const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let myCompanyContent = fs.readFileSync(myCompanyPath, 'utf8');

// 找到roleMarketRoles数组的开始和结束
const roleArrayStartMarker = 'const roleMarketRoles = [';
const roleArrayStart = myCompanyContent.indexOf(roleArrayStartMarker);
if (roleArrayStart === -1) {
  console.error('错误：找不到roleMarketRoles数组');
  process.exit(1);
}

let roleBracketCount = 0;
let rolePos = roleArrayStart + roleArrayStartMarker.length;
let roleEnd = -1;

for (let i = rolePos; i < myCompanyContent.length; i++) {
  const ch = myCompanyContent[i];
  if (ch === '[') roleBracketCount++;
  if (ch === ']') {
    if (roleBracketCount === 0) {
      roleEnd = i;
      break;
    }
    roleBracketCount--;
  }
}

if (roleEnd === -1) {
  console.error('错误：找不到roleMarketRoles数组结束');
  process.exit(1);
}

// 构建新的数组内容
const newRoleArray = `const roleMarketRoles = [${convertedText}\n  ];`;

// 替换数组
const before = myCompanyContent.substring(0, roleArrayStart);
const after = myCompanyContent.substring(roleEnd + 1);
const newContent = before + newRoleArray + after;

// 备份原文件
const backupPath = myCompanyPath + '.backup_' + Date.now();
fs.writeFileSync(backupPath, myCompanyContent);
console.log(`备份保存到: ${backupPath}`);

// 写入新内容
fs.writeFileSync(myCompanyPath, newContent);
console.log(`已更新 ${myCompanyPath}`);

// 提取所有分类
const categoryRegex = /category:\s*'([^']+)'/g;
const categories = new Set();
let match;
while ((match = categoryRegex.exec(convertedText)) !== null) {
  categories.add(match[1]);
}

console.log(`发现 ${categories.size} 个分类: ${Array.from(categories).join(', ')}`);

// 更新分类数组（如果需要）
const categoryArrayLine = "const roleCategories = ['全部', " + Array.from(categories).map(c => `'${c}'`).join(', ') + "];";
console.log('\n建议更新roleCategories数组为:');
console.log(categoryArrayLine);

console.log('\n✅ 数据迁移完成！');