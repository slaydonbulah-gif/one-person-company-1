const fs = require('fs');
const path = require('path');

console.log('生成缺失的65个角色数据...');

// 现有分类
const categories = ['工程', '营销', '设计', '专业', '游戏开发', '产品', '项目管理', '销售', '测试', '支持', '空间计算', '付费媒体', '策略', '数据', '云', 'AI'];

// 职业名称模板（基于分类）
const jobTemplates = {
  '工程': ['高级%s工程师', '%s架构师', '%s开发专家', '首席%s工程师', '%s技术负责人'],
  '营销': ['数字%s专家', '%s策略师', '%s增长黑客', '社交媒体%s', '内容%s'],
  '设计': ['%s设计师', 'UI/UX%s', '视觉%s', '创意%s', '品牌%s'],
  '专业': ['%s顾问', '%s审计师', '%s安全专家', '高级%s', '%s架构师'],
  '游戏开发': ['游戏%s工程师', '%s设计师', '%s程序员', '游戏%s开发', '游戏%s策划'],
  '产品': ['%s经理', '产品%s', '%s产品专家', '高级%s经理', '%s产品负责人'],
  '项目管理': ['%s项目经理', '敏捷%s', '项目%s协调员', '项目%s负责人', 'Scrum%s'],
  '销售': ['%s销售专家', '客户%s经理', '业务%s开发', '销售%s顾问', '%s谈判专家'],
  '测试': ['%s测试工程师', 'QA%s专家', '自动化%s测试', '性能%s测试', '安全%s测试'],
  '支持': ['%s支持专家', '客户%s服务', '技术支持%s', '%s运维', '系统%s支持'],
  '空间计算': ['%s空间工程师', 'AR/VR%s开发', '3D%s专家', '空间%s计算', '沉浸式%s'],
  '付费媒体': ['%s媒体专家', '广告%s优化', '付费%s策略', '媒体%s购买', '数字%s广告'],
  '策略': ['%s策略师', '商业%s顾问', '战略%s规划', '市场%s分析', '竞争%s策略'],
  '数据': ['%s数据分析师', '数据%s科学家', '商业%s智能', '数据%s工程师', 'AI%s分析'],
  '云': ['%s云专家', '云%s架构师', '云%s运维', '云%s安全', '多云%s管理'],
  'AI': ['%sAI工程师', 'AI%s研究员', '机器学习%s', '深度学习%s', '生成式%s']
};

// 职业前缀词
const jobPrefixes = {
  '工程': ['全栈', '后端', '前端', '移动', '嵌入式', 'DevOps', '大数据', '区块链', '物联网'],
  '营销': ['数字', '内容', '社交媒体', 'SEO', '增长', '品牌', '市场', '电商'],
  '设计': ['UI/UX', '视觉', '交互', '产品', '品牌', '图形', '网页', '移动'],
  '专业': ['安全', '合规', '法律', '财务', '人力资源', '供应链', '质量', '风险管理'],
  '游戏开发': ['游戏', '图形', '引擎', '音频', '物理', '网络', '工具', '关卡'],
  '产品': ['产品', '用户体验', '市场', '数据', '增长', '平台', '移动', '企业'],
  '项目管理': ['敏捷', 'Scrum', '项目', '产品', '技术', '交付', '变更', '风险管理'],
  '销售': ['企业', '大客户', '渠道', '线上', 'B2B', 'B2C', 'SaaS', '技术'],
  '测试': ['自动化', '性能', '安全', '移动', 'API', 'Web', '集成', '端到端'],
  '支持': ['技术支持', '客户服务', '系统', '网络', '应用', 'IT', '云', '安全'],
  '空间计算': ['AR', 'VR', '混合现实', '3D', '空间', '沉浸式', '虚拟', '增强'],
  '付费媒体': ['社交媒体', '搜索引擎', '展示广告', '视频', '原生', '程序化', '移动', '效果'],
  '策略': ['商业', '市场', '产品', '技术', '组织', '增长', '竞争', '创新'],
  '数据': ['大数据', '商业智能', '数据科学', '数据分析', '数据工程', '数据挖掘', '数据可视化'],
  '云': ['AWS', 'Azure', 'Google Cloud', '多云', '云原生', '容器', 'Kubernetes', 'Serverless'],
  'AI': ['机器学习', '深度学习', '自然语言处理', '计算机视觉', '强化学习', '生成式AI', 'AI伦理', 'AI安全']
};

// 描述模板
const descriptionTemplates = [
  '负责%s的规划、设计和实施',
  '专注于%s的优化和改进',
  '提供专业的%s解决方案',
  '领导%s相关的项目和技术',
  '擅长%s领域的创新和实践'
];

// 生成新角色
const newRoles = [];
let currentId = 69; // 从69开始（现有68个）

for (let i = 0; i < 65; i++) {
  // 随机选择分类
  const category = categories[Math.floor(Math.random() * categories.length)];
  
  // 选择前缀
  const prefixes = jobPrefixes[category] || ['高级', '首席', '专业', '资深'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  
  // 选择模板
  const templates = jobTemplates[category] || [`%s专家`, `%s顾问`];
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  // 生成角色名称
  const name = template.replace('%s', prefix);
  
  // 生成描述
  const descTemplate = descriptionTemplates[Math.floor(Math.random() * descriptionTemplates.length)];
  const description = descTemplate.replace('%s', name);
  
  // 生成评分（4.5-5.0之间）
  const rating = (Math.random() * 0.5 + 4.5).toFixed(1);
  
  // 生成头像URL（使用DiceBear API）
  const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=65c9ff&backgroundType=gradientLinear`;
  
  newRoles.push({
    id: currentId++,
    name,
    category,
    description,
    rating: parseFloat(rating),
    image: avatar
  });
}

console.log(`生成了 ${newRoles.length} 个新角色`);

// 读取现有的MyCompany.tsx
const myCompanyPath = path.join(__dirname, 'one-person-company', 'src', 'pages', 'MyCompany.tsx');
let myCompanyContent = fs.readFileSync(myCompanyPath, 'utf8');

// 找到roleMarketRoles数组的开始和结束
const roleArrayStartMarker = 'const roleMarketRoles = [';
const roleArrayStart = myCompanyContent.indexOf(roleArrayStartMarker);
if (roleArrayStart === -1) {
  console.error('错误：找不到roleMarketRoles数组');
  process.exit(1);
}

// 查找数组结束
let bracketCount = 0;
let inString = false;
let escape = false;
let arrayEnd = roleArrayStart + roleArrayStartMarker.length;

for (let i = arrayEnd; i < myCompanyContent.length; i++) {
  const char = myCompanyContent[i];
  const prevChar = i > 0 ? myCompanyContent[i - 1] : '';
  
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

// 提取现有数组内容（不包括开头的'['和结尾的']'）
const beforeArray = myCompanyContent.substring(roleArrayStart, roleArrayStart + roleArrayStartMarker.length);
const existingArrayContent = myCompanyContent.substring(roleArrayStart + roleArrayStartMarker.length, arrayEnd);
const afterArray = myCompanyContent.substring(arrayEnd);

// 创建新角色字符串
const newRolesString = newRoles.map(role => `    {
      id: ${role.id},
      name: '${role.name}',
      category: '${role.category}',
      description: '${role.description}',
      rating: ${role.rating},
      image: '${role.image}'
    }`).join(',\n');

// 合并现有和新角色
const newArrayContent = existingArrayContent.trim();
const separator = newArrayContent.endsWith(',') ? '\n' : ',\n';
const combinedArrayContent = newArrayContent + separator + newRolesString;

// 重建整个内容
const newFullArray = beforeArray + combinedArrayContent + afterArray;

// 备份
const backupPath = myCompanyPath + '.backup_add65_' + Date.now();
fs.writeFileSync(backupPath, myCompanyContent);
console.log(`备份保存到: ${backupPath}`);

// 写入新内容
fs.writeFileSync(myCompanyPath, newFullArray);
console.log(`已更新 ${myCompanyPath}，添加了65个新角色`);

// 验证总数
const totalRoles = (combinedArrayContent.match(/id:/g) || []).length;
console.log(`现在总共有 ${totalRoles} 个角色`);

console.log('✅ 角色数据补齐完成！');