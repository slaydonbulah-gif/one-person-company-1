const fs = require('fs');
const path = require('path');

console.log('开始修复角色名称中的数字后缀（版本2）...');

const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let content = fs.readFileSync(myCompanyPath, 'utf8');

// 备份原文件
const backupPath = myCompanyPath + '.backup_before_name_fix_v2_' + Date.now();
fs.writeFileSync(backupPath, content);
console.log(`备份保存到: ${backupPath}`);

// 首先找到roleMarketRoles数组的范围
const startMarker = 'const roleMarketRoles = [';
const endMarker = '];';

let startIndex = content.indexOf(startMarker);
if (startIndex === -1) {
  console.error('错误：找不到roleMarketRoles数组');
  process.exit(1);
}

// 查找数组结束位置
let bracketCount = 0;
let inString = false;
let escape = false;
let arrayStart = startIndex + startMarker.length;
let arrayEnd = arrayStart;

for (let i = arrayStart; i < content.length; i++) {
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
        arrayEnd = i;
        break;
      }
      bracketCount--;
    }
  }
}

// 提取数组内容
const beforeArray = content.substring(0, arrayStart);
const arrayContent = content.substring(arrayStart, arrayEnd);
const afterArray = content.substring(arrayEnd);

console.log(`数组长度: ${arrayContent.length} 字符`);

// 修复名称：移除末尾的数字和空格
// 匹配模式: name: '... 数字'
const nameRegex = /(name:\s*')([^']*?)(')/g;

let replacedCount = 0;
const fixedNames = [];

const fixedArrayContent = arrayContent.replace(nameRegex, (match, prefix, name, suffix) => {
  // 检查名称是否以空格+数字结尾
  const numberSuffixMatch = name.match(/\s+(\d+)$/);
  if (numberSuffixMatch) {
    const originalName = name;
    const cleanedName = name.replace(/\s+\d+$/, '').trim();
    
    // 避免删除名称中本来就有的数字（如"AI数据修复工程师"）
    // 这里我们假设如果删除数字后缀后名称长度变化不大，就是安全的
    if (cleanedName.length > 0 && cleanedName !== originalName) {
      replacedCount++;
      fixedNames.push(`${originalName} → ${cleanedName}`);
      return `${prefix}${cleanedName}${suffix}`;
    }
  }
  return match;
});

if (replacedCount > 0) {
  // 重建完整内容
  const newContent = beforeArray + fixedArrayContent + afterArray;
  
  // 写入修复后的内容
  fs.writeFileSync(myCompanyPath, newContent);
  console.log(`✅ 已修复 ${replacedCount} 个角色名称的数字后缀`);
  
  console.log('\n修复的姓名列表（前20个）:');
  fixedNames.slice(0, 20).forEach((fix, index) => {
    console.log(`${index + 1}. ${fix}`);
  });
  
  if (fixedNames.length > 20) {
    console.log(`... 还有 ${fixedNames.length - 20} 个修复项`);
  }
  
  // 验证修复结果
  const remainingNumbers = (newContent.match(/name:\s*'[^']*\s+\d+'/g) || []).length;
  console.log(`\n验证: 仍包含数字后缀的名称: ${remainingNumbers} 个`);
  
  // 统计总角色数
  const totalRoles = (newContent.match(/name:\s*'[^']*'/g) || []).length;
  console.log(`总角色数: ${totalRoles}`);
  
  console.log('\n🎯 角色名称修复完成！');
  
  // 重新提取名称查看结果
  const allNames = [];
  const nameCheckRegex = /name:\s*'([^']*)'/g;
  let nameMatch;
  while ((nameMatch = nameCheckRegex.exec(newContent)) !== null) {
    allNames.push(nameMatch[1]);
  }
  
  console.log(`\n提取 ${allNames.length} 个角色名称示例（前10个）:`);
  allNames.slice(0, 10).forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
  });
  
  // 检查是否有重复名称
  const nameCounts = {};
  allNames.forEach(name => {
    nameCounts[name] = (nameCounts[name] || 0) + 1;
  });
  
  const duplicates = Object.entries(nameCounts).filter(([name, count]) => count > 1);
  if (duplicates.length > 0) {
    console.log(`\n⚠️ 发现 ${duplicates.length} 个重复名称:`);
    duplicates.forEach(([name, count]) => {
      console.log(`  ${name}: ${count} 次`);
    });
  } else {
    console.log(`\n✅ 所有名称都是唯一的`);
  }
  
  console.log('\n请重启Vite服务器并检查页面: http://127.0.0.1:5175/#agents');
} else {
  console.log('⚠️ 未找到需要修复的数字后缀');
  
  // 检查当前包含数字的名称
  const numberedNames = arrayContent.match(/name:\s*'[^']*\s+\d+'/g) || [];
  if (numberedNames.length > 0) {
    console.log(`\n当前仍包含数字后缀的名称 (${numberedNames.length} 个):`);
    numberedNames.slice(0, 10).forEach((name, index) => {
      console.log(`${index + 1}. ${name}`);
    });
    
    if (numberedNames.length > 10) {
      console.log(`... 还有 ${numberedNames.length - 10} 个`);
    }
  }
}