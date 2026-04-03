const fs = require('fs');
const path = require('path');

console.log('生成完整的133个角色数组...');

// 1. 从RoleMarket.tsx提取68个角色
const roleMarketPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'RoleMarket.tsx');
const roleMarketContent = fs.readFileSync(roleMarketPath, 'utf8');

// 找到roles数组
const startMarker = 'const roles = [';
const start = roleMarketContent.indexOf(startMarker);
if (start === -1) {
  console.error('错误：找不到roles数组');
  process.exit(1);
}

// 提取数组内容
let bracketCount = 0;
let inString = false;
let escape = false;
let endPos = start + startMarker.length;

for (let i = endPos; i < roleMarketContent.length; i++) {
  const char = roleMarketContent[i];
  const prevChar = i > 0 ? roleMarketContent[i - 1] : '';
  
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

const rolesArrayText = roleMarketContent.substring(start + startMarker.length, endPos);

// 提取所有avatar URL
const avatarRegex = /avatar:\s*'([^']+)'/g;
const urls = [];
let match;
while ((match = avatarRegex.exec(rolesArrayText)) !== null) {
  urls.push(match[1]);
}

console.log(`从RoleMarket.tsx提取了 ${urls.length} 个角色`);

// 转换格式：移除icon和color，avatar->image
let converted = rolesArrayText
  .replace(/icon:\s*'[^']*',?\s*/g, '')
  .replace(/color:\s*'[^']*',?\s*/g, '')
  .replace(/avatar:/g, 'image:')
  .replace(/\s*\/\/.*$/gm, '')
  .replace(/,\s*}/g, '}');

// 重新插入正确的URL
const lines = converted.split('\n');
let currentUrlIndex = 0;
let finalLines = [];

for (let line of lines) {
  if (line.includes('image:')) {
    // 提取缩进
    const indent = line.match(/^\s*/)[0];
    line = `${indent}image: '${urls[currentUrlIndex]}'`;
    currentUrlIndex++;
  }
  finalLines.push(line);
}

const baseRolesText = finalLines.join('\n');

// 2. 生成65个新角色
const categories = ['工程', '营销', '设计', '专业', '游戏开发', '产品', '项目管理', '销售', '测试', '支持', '空间计算', '付费媒体', '策略', '数据', '云', 'AI'];

// 职业名称和描述模板
const jobNames = [
  '高级开发工程师', '首席架构师', '技术总监', '产品负责人', '运营专家',
  '数据分析师', '用户体验设计师', '市场策略师', '增长黑客', '内容创作者',
  '安全工程师', '测试专家', '运维工程师', '前端开发', '后端开发',
  '移动开发', '云架构师', 'AI研究员', '机器学习工程师', '区块链专家',
  '物联网工程师', '大数据专家', 'DevOps工程师', 'SRE工程师', 'QA工程师',
  '产品经理', '项目经理', '销售总监', '客户成功经理', '技术支持',
  '品牌设计师', '视觉设计师', '交互设计师', '动效设计师', '插画师',
  'SEO专家', 'SEM专家', '社交媒体经理', '内容策略师', '公关专家',
  '财务分析师', '人力资源专家', '法务顾问', '行政主管', '采购经理',
  '供应链专家', '物流经理', '仓库管理员', '生产主管', '质量经理'
];

// 确保有足够的不同名称
const jobTemplates = jobNames.map(name => ({
  name,
  desc: `负责${name}相关工作，提供专业解决方案和技术支持`
}));

// 生成新角色
const newRoles = [];
let id = 69; // 从69开始

for (let i = 0; i < 65; i++) {
  const template = jobTemplates[i % jobTemplates.length];
  const category = categories[Math.floor(Math.random() * categories.length)];
  const rating = (Math.random() * 0.5 + 4.5).toFixed(1);
  const name = `${template.name} ${i + 1}`;
  
  newRoles.push({
    id: id++,
    name,
    category,
    description: template.desc,
    rating: parseFloat(rating),
    image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=65c9ff&backgroundType=gradientLinear`
  });
}

// 生成新角色字符串
const newRolesText = newRoles.map(role => `    {
      id: ${role.id},
      name: '${role.name}',
      category: '${role.category}',
      description: '${role.description}',
      rating: ${role.rating},
      image: '${role.image}'
    }`).join(',\n');

// 3. 合并为完整的133个角色数组
const fullRolesArray = `const roleMarketRoles = [${baseRolesText},\n${newRolesText}\n  ];`;

// 4. 替换MyCompany.tsx中的数组
const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let myCompanyContent = fs.readFileSync(myCompanyPath, 'utf8');

// 找到roleMarketRoles数组的开始和结束
const roleArrayStartMarker = 'const roleMarketRoles = [';
const roleArrayStart = myCompanyContent.indexOf(roleArrayStartMarker);
if (roleArrayStart === -1) {
  console.error('错误：找不到roleMarketRoles数组');
  process.exit(1);
}

// 查找匹配的结束位置
let rbCount = 0;
let inStr = false;
let esc = false;
let roleEndPos = roleArrayStart + roleArrayStartMarker.length;

for (let i = roleEndPos; i < myCompanyContent.length; i++) {
  const char = myCompanyContent[i];
  const prevChar = i > 0 ? myCompanyContent[i - 1] : '';
  
  if (esc) {
    esc = false;
  } else if (char === '\\') {
    esc = true;
  } else if (char === "'" && !esc) {
    inStr = !inStr;
  } else if (!inStr) {
    if (char === '[') rbCount++;
    if (char === ']') {
      if (rbCount === 0) {
        roleEndPos = i;
        break;
      }
      rbCount--;
    }
  }
}

// 替换
const before = myCompanyContent.substring(0, roleArrayStart);
const after = myCompanyContent.substring(roleEndPos + 1);
const finalContent = before + fullRolesArray + after;

// 备份
const backupPath = myCompanyPath + '.backup_final133_' + Date.now();
fs.writeFileSync(backupPath, myCompanyContent);

// 写入
fs.writeFileSync(myCompanyPath, finalContent);

console.log(`✅ 完成！已创建133个角色`);
console.log(`- 从RoleMarket.tsx: 68个角色`);
console.log(`- 新生成: 65个角色`);
console.log(`- 总计: 133个角色`);

// 验证语法
const roleCount = (finalContent.match(/id:/g) || []).length;
console.log(`验证: 文件中找到 ${roleCount} 个角色`);

if (roleCount === 133) {
  console.log('✅ 角色数量正确！');
} else {
  console.log('⚠️  角色数量可能不正确');
}

console.log('\n请重启Vite服务器并检查页面: http://127.0.0.1:5175/#agents');