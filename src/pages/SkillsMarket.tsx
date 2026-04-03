import { useState } from 'react';

const SkillsMarket: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('🔥 热门推荐');

  const skills = [
    {
      id: 1,
      title: 'Google Search Agent',
      version: 'v1.4.2',
      description: '精准的自动化搜索工具，支持大规模关键词提取与网页元数据深度分析。',
      calls: '1.2M Calls',
      rating: 4.9,
      icon: 'travel_explore',
      color: 'primary',
    },
    {
      id: 2,
      title: 'Data Scraper Pro',
      version: 'v3.0.0',
      description: '企业级数据抓取引擎，内置自动代理旋转与反爬虫协议绕过。支持结构化导出。',
      calls: '854K Calls',
      rating: 4.7,
      icon: 'database',
      color: 'secondary-container',
    },
    {
      id: 3,
      title: 'Email Automation',
      version: 'v2.1.5',
      description: '智能邮件处理工作流，支持自然语言解析邮件意图并自动分类、回复。',
      calls: '342K Calls',
      rating: 4.8,
      icon: 'alternate_email',
      color: 'tertiary',
    },
    {
      id: 4,
      title: 'Neural Link Bridge',
      version: 'Beta',
      description: '顶级神经连接协议，直接在系统层级实现思维指令转换。Beta版本已开放。',
      calls: 'Real-time',
      rating: 0,
      icon: 'psychology',
      color: 'primary',
      highlight: true,
      isNew: true,
    },
    {
      id: 5,
      title: 'Shell Executor AI',
      version: 'v0.9.1',
      description: '安全的隔离沙箱环境，允许AI在严格审计下执行Bash脚本与系统维护任务。',
      calls: '12K Calls',
      rating: 4.2,
      icon: 'terminal',
      color: 'outline',
    },
    {
      id: 6,
      title: 'Code Refactor Pro',
      version: 'v2.4.0',
      description: '全语种代码重构工具。自动修复漏洞，提升性能，优化架构逻辑。',
      calls: '2.1M Calls',
      rating: 4.9,
      icon: 'code_blocks',
      color: 'primary-container',
    },
    {
      id: 7,
      title: 'Privacy Guard',
      version: 'v1.0.0',
      description: '在所有数据流经AI之前进行敏感信息去中心化掩码处理。保护核心隐私。',
      calls: '1.1M Calls',
      rating: 5.0,
      icon: 'shield_with_heart',
      color: 'secondary',
    },
    {
      id: 8,
      title: 'Log Analyst',
      version: 'v5.2.1',
      description: '实时监控系统日志，利用时序分析预测潜在故障并在崩溃前发出预警。',
      calls: '432K Calls',
      rating: 4.6,
      icon: 'troubleshoot',
      color: 'error',
    },
  ];

  const tags = [
    '🔥 热门推荐',
    '🤖减少token',
    '🕸️ 优化上下文',
    '📧 记忆管理',
    '🛠️ 开发者工具',
    '🛡️ 安全审计',
  ];

  const filteredSkills = skills.filter(skill =>
    skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    skill.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-4"> {/* 减小顶部内边距 */}
      {/* Hero Banner Section */}
      <section className="relative h-[280px] rounded-lg overflow-hidden mb-8 group">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDDQoivg_vYY4jZtdNmP2KE6iKDAJPLP0azLBS6SB-tBVtTaTa7dKFOCMjcncP8tcS_eJWefpHz-OS3AJdWmQBR2penVGYFF88K7N2RuNtgpq2nIq6fIdQQa_zX3tpdU4mjxaP2A2938H-3FyoyR3pYisaC4yNW6up193pjugEqzQvVPEnnMKHRq2KRjFDGLPMA6BU3_YY79a9T8NSf2aN75mlCzgu_0v2FqqNTT9vFY84k_sqsoOO1mDPKk7JaxAGaiOr0dHZRwA")`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
        <div className="relative h-full flex flex-col justify-center px-8 max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-secondary-container rounded-full status-pulse"></span>
            <span className="text-secondary-container font-headline text-[10px] tracking-[0.2em] uppercase">
              Protocol v2.0 Live Now
            </span>
          </div>
          <h1 className="text-3xl font-headline font-bold text-on-surface mb-3 leading-tight">
            Neural Link Bridge <br />
            <span className="text-primary">现已接入核心</span>
          </h1>
          <p className="text-on-surface-variant font-body text-sm mb-6 line-clamp-2">
            实现人类神经系统与硅基处理器的无缝握手。毫秒级延迟，企业级安全加密协议，专为高强度自动化流设计。
          </p>
          <div className="flex gap-3">
            <button className="px-6 py-2 bg-primary text-on-primary font-headline font-bold text-sm tracking-wide active:scale-95 transition-all">
              立即激活
            </button>
            <button className="px-6 py-2 border border-outline-variant text-on-surface font-headline font-bold text-sm tracking-wide hover:bg-surface-container-highest transition-all">
              查看文档
            </button>
          </div>
        </div>
      </section>

      {/* Quick Access Tags + 搜索框 */}
      <section className="mb-8 overflow-x-auto no-scrollbar flex gap-3 pb-2 items-center">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-1.5 rounded-full border whitespace-nowrap text-xs font-medium transition-colors ${
              activeTag === tag
                ? 'bg-surface-container border-outline-variant/30 text-primary'
                : 'bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {tag}
          </button>
        ))}
        <div className="relative ml-auto">
          <input
            type="text"
            placeholder="探索原子技能..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="bg-surface-container-lowest border-none border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-xs py-1 pl-3 pr-8 w-56 font-body"
          />
          <span className="material-symbols-outlined absolute right-2 top-1 text-outline text-base">
            search
          </span>
        </div>
      </section>

      {/* Skill Grid - flex 强制并排 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filteredSkills.map(skill => (
          <div
            key={skill.id}
            style={{ flex: '1 1 240px', minWidth: '220px' }}
            className={`glass-panel p-4 group hover:bg-surface-container transition-all duration-300 flex flex-col ${
              skill.highlight
                ? 'border-2 border-primary shadow-[0_0_20px_rgba(255,181,153,0.1)]'
                : 'border-b-2 border-transparent hover:border-primary'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div
                className={`p-2 bg-surface-container-lowest rounded-sm ${
                  skill.color === 'primary' ? 'text-primary' :
                  skill.color === 'secondary-container' ? 'text-secondary-container' :
                  skill.color === 'tertiary' ? 'text-tertiary' :
                  skill.color === 'outline' ? 'text-outline' :
                  skill.color === 'primary-container' ? 'text-primary-container' :
                  skill.color === 'secondary' ? 'text-secondary' :
                  skill.color === 'error' ? 'text-error' :
                  'text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">{skill.icon}</span>
              </div>
              {skill.isNew ? (
                <span className="bg-primary text-on-primary text-[9px] font-headline font-bold px-2 py-0.5 rounded-sm uppercase tracking-tighter">
                  New
                </span>
              ) : (
                <span className="text-[9px] font-headline font-bold px-2 py-0.5 border border-outline-variant rounded-sm text-on-surface-variant group-hover:border-primary group-hover:text-primary transition-colors">
                  {skill.version}
                </span>
              )}
            </div>
            <h3 className="font-headline font-bold text-base mb-2 text-on-surface">{skill.title}</h3>
            <p className="text-on-surface-variant text-xs font-body mb-4 flex-grow leading-relaxed">
              {skill.description}
            </p>
            <div className="flex items-center justify-between mt-auto pt-3 border-t border-outline-variant/15">
              <div className="flex items-center gap-1 text-secondary">
                <span className="material-symbols-outlined text-xs">bolt</span>
                <span className="text-[10px] font-mono">{skill.calls}</span>
              </div>
              {skill.rating > 0 ? (
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <span
                    className="material-symbols-outlined text-xs"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span className="text-[10px] font-mono">{skill.rating}</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-secondary-container">
                  <span
                    className="material-symbols-outlined text-xs"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    verified
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-tighter">Stable</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Meta */}
      <footer className="mt-16 border-t border-outline-variant/20 pt-6 pb-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-sm font-bold text-primary-container"></span>
          <p className="text-on-surface-variant text-[10px] font-body"></p>
        </div>
        <div className="flex gap-6">
          <a
            href="#"
            className="text-[10px] text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest font-headline"
          >
            Status Page
          </a>
          <a
            href="#"
            className="text-[10px] text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest font-headline"
          >
            API Reference
          </a>
          <a
            href="#"
            className="text-[10px] text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest font-headline"
          >
            Legal
          </a>
        </div>
      </footer>
    </div>
  );
};

export default SkillsMarket;