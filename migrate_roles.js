const fs = require('fs');
const path = require('path');

// 读取RoleMarket.tsx
const roleMarketPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'RoleMarket.tsx');
const content = fs.readFileSync(roleMarketPath, 'utf8');

// 找到roles数组
const start = content.indexOf('const roles = [');
if (start === -1) {
  console.error('找不到roles数组');
  process.exit(1);
}

// 找到数组结束
let bracketCount = 0;
let end = start + 14; // 'const roles = ['.length
for (let i = end; i < content.length; i++) {
  if (content[i] === '[') bracketCount++;
  if (content[i] === ']') {
    bracketCount--;
    if (bracketCount === -1) {
      end = i;
      break;
    }
  }
}

const rolesText = content.substring(start + 14, end);

// 简单的解析（简化版，假设格式一致）
const roleRegex = /\{[\s\S]*?\}(?=\s*,)/g;
const roles = [];
let match;

// 提取每个角色对象
let tempText = rolesText;
let id = 1;
while ((match = /\{[\s\S]*?\}(?=\s*,|\s*\])/.exec(tempText)) !== null) {
  const roleBlock = match[0];
  
  // 提取字段
  const nameMatch = /name:\s*'([^']+)'/.exec(roleBlock);
  const categoryMatch = /category:\s*'([^']+)'/.exec(roleBlock);
  const descMatch = /description:\s*'([^']+)'/.exec(roleBlock);
  const ratingMatch = /rating:\s*([0-9.]+)/.exec(roleBlock);
  const avatarMatch = /avatar:\s*'([^']+)'/.exec(roleBlock);
  
  if (nameMatch && categoryMatch && descMatch && ratingMatch && avatarMatch) {
    roles.push({
      id: id++,
      name: nameMatch[1],
      category: categoryMatch[1],
      description: descMatch[1],
      rating: parseFloat(ratingMatch[1]),
      avatar: avatarMatch[1]
    });
  }
  
  tempText = tempText.substring(match.index + match[0].length);
}

console.log(`提取了 ${roles.length} 个角色`);

// 生成新的数组字符串
const newRolesArray = `const roleMarketRoles = [\n${roles.map(role => `    {\n      id: ${role.id},\n      name: "${role.name}",\n      category: "${role.category}",\n      description: "${role.description}",\n      rating: ${role.rating},\n      avatar: "${role.avatar}"\n    }`).join(',\n')}\n  ];`;

// 读取MyCompany.tsx
const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let myCompanyContent = fs.readFileSync(myCompanyPath, 'utf8');

// 找到旧的roleMarketRoles数组
const oldStart = myCompanyContent.indexOf('const roleMarketRoles = [');
if (oldStart === -1) {
  console.error('找不到roleMarketRoles数组');
  process.exit(1);
}

let oldBracketCount = 0;
let oldEnd = oldStart + 25; // 'const roleMarketRoles = ['.length
for (let i = oldEnd; i < myCompanyContent.length; i++) {
  if (myCompanyContent[i] === '[') oldBracketCount++;
  if (myCompanyContent[i] === ']') {
    oldBracketCount--;
    if (oldBracketCount === -1) {
      oldEnd = i + 1; // 包括']'
      break;
    }
  }
}

// 替换数组
const before = myCompanyContent.substring(0, oldStart);
const after = myCompanyContent.substring(oldEnd);
const newContent = before + newRolesArray + after;

// 备份原文件
fs.writeFileSync(myCompanyPath + '.backup_' + Date.now(), myCompanyContent);

// 写入新内容
fs.writeFileSync(myCompanyPath, newContent);

console.log('已更新MyCompany.tsx中的角色数据');

// 提取所有分类
const categories = [...new Set(roles.map(r => r.category))].sort();
console.log('所有分类:', categories);

// 更新分类数组（如果需要）
const categoryArray = `['全部', ${categories.map(c => `'${c}'`).join(', ')}]`;
console.log('建议的roleCategories数组:', categoryArray);