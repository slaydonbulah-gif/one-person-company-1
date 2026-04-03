const fs = require('fs');
const path = require('path');

console.log('开始修复角色名称中的数字后缀...');

const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let content = fs.readFileSync(myCompanyPath, 'utf8');

// 备份原文件
const backupPath = myCompanyPath + '.backup_before_name_fix_' + Date.now();
fs.writeFileSync(backupPath, content);
console.log(`备份保存到: ${backupPath}`);

// 查找并修复所有name字段中的数字后缀
// 匹配模式: name: '... 数字'，例如: name: '交互设计师33'
const namePattern = /(name:\s*')([^']*?)\s*(\d+)(')/g;

let replacedCount = 0;
const fixedNames = [];

const newContent = content.replace(namePattern, (match, prefix, namePart, numberSuffix, suffix) => {
  // 检查是否真的是数字后缀（而不是名称本身包含的数字）
  // 如果namePart已经以数字结尾，可能是专业名称的一部分，不处理
  const cleanedName = namePart.replace(/\s+\d+$/, '').trim();
  
  if (cleanedName !== namePart) {
    replacedCount++;
    fixedNames.push(`${namePart} → ${cleanedName}`);
    return `${prefix}${cleanedName}${suffix}`;
  }
  return match;
});

// 写入修复后的内容
if (replacedCount > 0) {
  fs.writeFileSync(myCompanyPath, newContent);
  console.log(`✅ 已修复 ${replacedCount} 个角色名称的数字后缀`);
  
  console.log('\n修复的姓名列表:');
  fixedNames.forEach((fix, index) => {
    console.log(`${index + 1}. ${fix}`);
  });
  
  // 验证修复结果
  const remainingNumbers = (newContent.match(/name:\s*'[^']*\d+'/g) || []).length;
  console.log(`\n验证: 仍包含数字后缀的名称: ${remainingNumbers} 个`);
  
  // 统计总角色数
  const totalRoles = (newContent.match(/name:\s*'[^']*'/g) || []).length;
  console.log(`总角色数: ${totalRoles}`);
  
  console.log('\n🎯 角色名称修复完成！');
  console.log('请重启Vite服务器并检查页面: http://127.0.0.1:5175/#agents');
} else {
  console.log('⚠️ 未找到需要修复的数字后缀');
  console.log('可能已经修复过，或数字是名称的一部分（如"AI数据修复工程师"中的"AI"）');
  
  // 检查当前包含数字的名称
  const numberedNames = content.match(/name:\s*'[^']*\d+'/g) || [];
  if (numberedNames.length > 0) {
    console.log('\n当前仍包含数字的名称:');
    numberedNames.forEach((name, index) => {
      console.log(`${index + 1}. ${name}`);
    });
  }
}