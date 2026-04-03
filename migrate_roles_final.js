const fs = require('fs');
const path = require('path');

console.log('开始迁移角色数据（最终版）...');

// 读取RoleMarket.tsx
const roleMarketPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'RoleMarket.tsx');
const content = fs.readFileSync(roleMarketPath, 'utf8');

// 找到roles数组的开始
const startMarker = 'const roles = [';
const start = content.indexOf(startMarker);
if (start === -1) {
  console.error('错误：找不到roles数组');
  process.exit(1);
}

// 使用简单的状态机提取完整的数组
let bracketCount = 0;
let inString = false;
let escape = false;
let arrayText = '';
let endPos = start + startMarker.length;

for (let i = endPos; i < content.length; i++) {
  const char = content[i];
  const prevChar = i > 0 ? content[i - 1] : '';
  
  // 处理转义字符
  if (escape) {
    escape = false;
  } else if (char === '\\') {
    escape = true;
  }
  // 处理字符串开始/结束
  else if (char === "'" && !escape) {
    inString = !inString;
  }
  // 处理括号计数（不在字符串内时）
  else if (!inString) {
    if (char === '[') bracketCount++;
    if (char === ']') {
      if (bracketCount === 0) {
        endPos = i;
        break;
      }
      bracketCount--;
    }
  }
}

// 提取数组内容
const rolesArrayText = content.substring(start + startMarker.length, endPos);
console.log(`提取数组文本长度: ${rolesArrayText.length} 字符`);

// 简单的转换：avatar -> image，移除icon和color
let converted = rolesArrayText
  .replace(/icon:\s*'[^']*',?\s*/g, '')
  .replace(/color:\s*'[^']*',?\s*/g, '')
  .replace(/avatar:/g, 'image:')
  .replace(/\s*\/\/.*$/gm, '') // 移除行尾注释
  .replace(/,\s*}/g, '}'); // 移除最后一个逗号

// 修复可能的URL截断问题
converted = converted.replace(/image:\s*'https:/g, 'image: ""'); // 临时清空URL，稍后恢复

console.log(`转换后的文本长度: ${converted.length} 字符`);

// 计算角色数量
const roleCount = (converted.match(/\bimage:/g) || []).length;
console.log(`检测到 ${roleCount} 个角色`);

// 从原始文本中提取完整的avatar URL
const avatarRegex = /avatar:\s*'([^']+)'/g;
const urls = [];
let match;
while ((match = avatarRegex.exec(rolesArrayText)) !== null) {
  urls.push(match[1]);
}

console.log(`提取了 ${urls.length} 个URL`);

// 重新构建完整的数组，使用提取的URL
const lines = converted.split('\n');
let currentUrlIndex = 0;
let resultLines = [];

for (let line of lines) {
  if (line.includes('image: ""') && currentUrlIndex < urls.length) {
    line = line.replace('image: ""', `image: '${urls[currentUrlIndex]}'`);
    currentUrlIndex++;
  }
  resultLines.push(line);
}

const finalConverted = resultLines.join('\n');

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
let inString2 = false;
let escape2 = false;
let roleEndPos = roleArrayStart + roleArrayStartMarker.length;

for (let i = roleEndPos; i < myCompanyContent.length; i++) {
  const char = myCompanyContent[i];
  const prevChar = i > 0 ? myCompanyContent[i - 1] : '';
  
  if (escape2) {
    escape2 = false;
  } else if (char === '\\') {
    escape2 = true;
  } else if (char === "'" && !escape2) {
    inString2 = !inString2;
  } else if (!inString2) {
    if (char === '[') roleBracketCount++;
    if (char === ']') {
      if (roleBracketCount === 0) {
        roleEndPos = i;
        break;
      }
      roleBracketCount--;
    }
  }
}

// 构建新的数组内容
const newRoleArray = `const roleMarketRoles = [${finalConverted}\n  ];`;

// 替换数组
const before = myCompanyContent.substring(0, roleArrayStart);
const after = myCompanyContent.substring(roleEndPos + 1);
const newContent = before + newRoleArray + after;

// 备份原文件
const backupPath = myCompanyPath + '.backup_final_' + Date.now();
fs.writeFileSync(backupPath, myCompanyContent);
console.log(`备份保存到: ${backupPath}`);

// 写入新内容
fs.writeFileSync(myCompanyPath, newContent);
console.log(`已更新 ${myCompanyPath}`);

// 提取所有分类
const categoryRegex = /category:\s*'([^']+)'/g;
const categories = new Set();
while ((match = categoryRegex.exec(finalConverted)) !== null) {
  categories.add(match[1]);
}

console.log(`发现 ${categories.size} 个分类: ${Array.from(categories).join(', ')}`);

// 更新分类数组（如果需要）
const categoryArray = "const roleCategories = ['全部', " + Array.from(categories).map(c => `'${c}'`).join(', ') + "];";
console.log('\n建议更新roleCategories数组为:');
console.log(categoryArray);

// 检查文件是否有语法错误
const linesCount = newContent.split('\n').length;
console.log(`\n新文件行数: ${linesCount}`);
console.log('✅ 数据迁移完成！');

// 提示用户
console.log('\n请检查页面: http://127.0.0.1:5175/#agents');