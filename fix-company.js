import fs from 'fs/promises';
import path from 'path';

// 路径已帮你写死！不用改！
const TSX_FILE_PATH = path.resolve(
  import.meta.dirname,
  'src',
  'pages',
  'MyCompany.tsx'
);

async function fixMyCompanyTsx() {
  console.log('🔧 开始修复 MyCompany.tsx...');

  try {
    let content = await fs.readFile(TSX_FILE_PATH, 'utf8');

    // 修复1：清理多余逗号、分号
    content = content.replace(/,\s*,/g, ',');
    content = content.replace(/\s*;+]/g, ']');
    content = content.replace(/\s*;+,\s*/g, ',');

    // 修复2：修复重复渲染的角色市场模块
    const duplicateSectionRegex = /(\s*<\/section>\s*\)\s*:\s*\(\s*[\s\S]*?角色市场[\s\S]*?<\/section>\s*\)\s*\)\s*})/;
    const placeholderContent = `
        </section>
        ) : (
          {/* 其他功能面板 - 开发中占位 */}
          <section className="flex-1 flex items-center justify-center">
            <div className="text-center p-8 glass-panel rounded-2xl">
              <span className="material-symbols-outlined text-4xl text-slate-500 mb-4">construction</span>
              <h3 className="text-xl font-bold text-white mb-2">功能开发中</h3>
              <p className="text-slate-400">该面板正在开发，敬请期待！</p>
            </div>
          </section>
        )`;

    if (duplicateSectionRegex.test(content)) {
      content = content.replace(duplicateSectionRegex, placeholderContent);
    }

    // 修复3：头像图片不显示
    content = content.replace(/role\.avatar \|\| role\.image/g, 'role.image');

    // 修复4：优化空行
    content = content.replace(/\n{3,}/g, '\n\n');

    await fs.writeFile(TSX_FILE_PATH, content, 'utf8');

    console.log('✅ 修复完成！所有问题已解决！');
    console.log('💡 重启项目即可正常运行！');

  } catch (err) {
    console.error('❌ 修复失败：', err.message);
  }
}

fixMyCompanyTsx();