const fs = require('fs');
const path = require('path');

console.log('提取所有角色名称...');

const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
const content = fs.readFileSync(myCompanyPath, 'utf8');

// 查找roleMarketRoles数组
const startMarker = 'const roleMarketRoles = [';
const start = content.indexOf(startMarker);
if (start === -1) {
  console.error('错误：找不到roleMarketRoles数组');
  process.exit(1);
}

// 提取数组内容
let bracketCount = 0;
let inString = false;
let escape = false;
let arrayText = '';
let endPos = start + startMarker.length;

for (let i = endPos; i < content.length; i++) {
  const char = content[i];
  const prevChar = i > 0 ? content[i - 1] : '';
  
  if (escape) {
    escape = false;
  } else if (char === '\\') {
    escape = true;
  } else if (char === "'" && !escape) {
    inString = !inString;
  } else if (!inString) {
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

const arrayContent = content.substring(start + startMarker.length, endPos);

// 提取所有name字段
const nameRegex = /name:\s*'([^']+)'/g;
const names = [];
let match;

while ((match = nameRegex.exec(arrayContent)) !== null) {
  names.push(match[1]);
}

console.log(`提取了 ${names.length} 个角色名称：\n`);

// 格式化输出
for (let i = 0; i < names.length; i++) {
  console.log(`${i + 1}. ${names[i]}`);
}

console.log(`\n总计: ${names.length} 个角色`);

// 按分类分组统计
const categoryRegex = /category:\s*'([^']+)'/g;
const categories = new Map();
let categoryMatch;
let currentIndex = 0;

while ((categoryMatch = categoryRegex.exec(arrayContent)) !== null) {
  const category = categoryMatch[1];
  if (currentIndex < names.length) {
    const name = names[currentIndex];
    if (!categories.has(category)) {
      categories.set(category, []);
    }
    categories.get(category).push(name);
  }
  currentIndex++;
}

console.log('\n按分类统计：');
for (const [category, categoryNames] of categories) {
  console.log(`${category}: ${categoryNames.length} 个角色`);
}

// 保存到文件
const outputPath = path.join(__dirname, 'role_names_2026-03-16.txt');
const outputContent = `角色名称列表 (共${names.length}个) - 生成时间: ${new Date().toISOString()}\n\n` +
  names.map((name, index) => `${index + 1}. ${name}`).join('\n') +
  `\n\n按分类统计：\n` +
  Array.from(categories.entries())
    .map(([category, categoryNames]) => `${category}: ${categoryNames.length} 个角色`)
    .join('\n');

fs.writeFileSync(outputPath, outputContent);
console.log(`\n名称列表已保存到: ${outputPath}`);