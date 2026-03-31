import { useState } from 'react';

const KnowledgeMarket: React.FC = () => {
  const [activeIndustry, setActiveIndustry] = useState('电子商务');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { label: '总数据集数 / TOTAL DATASETS', value: '52,108', change: '+12.4%', icon: 'database' },
    { label: '活跃节点 / ACTIVE NODES', value: '1,840', icon: 'hub', pulse: true },
    { label: '总向量容量 / TOTAL VECTOR CAPACITY', value: '3.2 PB', suffix: 'MAX LOAD', icon: 'memory' },
  ];

  const industries = [
    { id: '电子商务', label: '电子商务', icon: 'shopping_cart' },
    { id: '跨境贸易', label: '跨境贸易', icon: 'language' },
    { id: '法律合规', label: '法律合规', icon: 'gavel' },
    { id: '医疗健康', label: '医疗健康', icon: 'medical_services' },
    { id: '金融科技', label: '金融科技', icon: 'payments' },
    { id: '智慧物流', label: '智慧物流', icon: 'local_shipping' },
  ];

  return (
    <div style={{ width: '100%', padding: '1rem 2rem' }}>
      {/* 顶部行业分类导航栏 */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', overflowX: 'auto', borderBottom: '1px solid rgba(90, 65, 56, 0.3)', paddingBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginRight: '1.5rem', flexShrink: 0 }}>
            <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(169, 138, 127, 0.6)', fontFamily: 'Space Grotesk, sans-serif', textTransform: 'uppercase' }}>
              行业维度 / FILTER
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', flex: 1 }}>
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setActiveIndustry(ind.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap',
                  background: activeIndustry === ind.id ? '#271d1a' : 'transparent',
                  color: activeIndustry === ind.id ? '#00f1fe' : 'rgba(241, 223, 216, 0.6)',
                  borderBottom: activeIndustry === ind.id ? '2px solid #ec5b13' : 'none',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  cursor: 'pointer',
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{ind.icon}</span>
                <span>{ind.label}</span>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexShrink: 0, marginLeft: '1rem' }}>
            <button style={{ padding: '0.375rem 0.75rem', background: '#140c09', fontSize: '10px', fontWeight: 'bold', border: '1px solid rgba(90, 65, 56, 0.3)', transition: 'all 0.2s', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#a98a7f' }}>
              重置
            </button>
            <div style={{ width: '1px', height: '1rem', background: 'rgba(90, 65, 56, 0.2)', alignSelf: 'center' }}></div>
            <button style={{ color: 'rgba(241, 223, 216, 0.4)', transition: 'all 0.2s' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* 统计卡片区 - 三列并排 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '48px' }}>
        {stats.map((stat, idx) => (
          <div
            key={idx}
            style={{ flex: '1 1 0%', minWidth: '240px', background: 'rgba(35, 25, 22, 0.6)', backdropFilter: 'blur(20px)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', position: 'relative', overflow: 'hidden', borderRadius: '0.5rem' }}
          >
            <div style={{ position: 'absolute', right: '-20px', top: '-20px', opacity: 0.1, transition: 'transform 0.5s' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '8rem' }}>{stat.icon}</span>
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#a98a7f', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 900, color: '#f1dfd8' }}>{stat.value}</span>
              {stat.change && <span style={{ fontSize: '0.75rem', color: '#00dbe7' }}>{stat.change}</span>}
              {stat.pulse && <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', backgroundColor: '#ffb599', animation: 'pulse 1.5s infinite' }}></div>}
              {stat.suffix && <span style={{ fontSize: '0.75rem', color: '#ffb599' }}>{stat.suffix}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Bento Grid - 使用固定百分比并排 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
        {/* 电商大卡片 */}
        <div style={{ flex: '2 1 500px', minWidth: '400px', background: 'rgba(39, 29, 26, 0.6)', backdropFilter: 'blur(20px)', borderLeft: '2px solid #f5611b', overflow: 'hidden' }}>
          <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', height: '100%' }}>
            <div style={{ flex: '1 1 50%', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <span style={{ background: 'rgba(245, 97, 27, 0.2)', color: '#ffb599', padding: '0 0.5rem', fontSize: '10px', fontWeight: 'bold', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Apache 2.0</span>
                  <span style={{ fontSize: '0.75rem', color: '#a98a7f' }}>V-ID: E-7742</span>
                </div>
                <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem', lineHeight: 1.2 }}>全球电商 SKU<br />关联图谱</h2>
                <p style={{ fontSize: '0.875rem', color: '#e2bfb3', marginBottom: '1.5rem', lineHeight: 1.5 }}>基于跨平台交易数据的多维向量映射模型，支持异构电商系统的实时SKU对齐与价格趋势预测。</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '10px', color: '#a98a7f', textTransform: 'uppercase' }}>向量维度</span>
                  <span style={{ fontWeight: 'bold', color: '#00dbe7' }}>1536-D</span>
                </div>
                <div style={{ width: '1px', height: '2rem', background: 'rgba(90, 65, 56, 0.3)' }}></div>
                <div>
                  <span style={{ fontSize: '10px', color: '#a98a7f', textTransform: 'uppercase' }}>数据量</span>
                  <span style={{ fontWeight: 'bold', color: '#ffb599' }}>4.8 TB</span>
                </div>
              </div>
            </div>
            <div style={{ flex: '1 1 50%', position: 'relative', minHeight: '256px' }}>
              <img
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(50%) brightness(0.5)', transition: 'filter 0.7s' }}
                alt="Abstract visualization of massive data network"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS0jyPwhqK0yJh50L3-ZjtG-T0xEPe_WLuYSyJgmF5Z2gJAj-2m7aBpub2L7D5C_IYpSkRII7rKcPdWUmoeG2IqVaDvpGpXLKRPSXdsZGiKgSYL8kCjPya8VdeYHIwZTjXwXN6bKlNsXowiBgzroJ8wcZomiTMrFICpPWhck-IPsCp_BwGSm-11TWkjuUMxYrVRFcPvn1TOl3T-vW0BFSBMEM7WfneWloOluDFGLpDDVa0fXX5osD2sq5nmgS8RtUmFgcHLwFHLg"
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(39, 29, 26, 0.8), transparent)' }}></div>
              <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button style={{ padding: '0.5rem 1.5rem', background: 'linear-gradient(to right, #f5611b, #ffb599)', color: '#370e00', fontWeight: 'bold', fontSize: '0.875rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', transition: 'scale 0.2s' }}>部署到本地</button>
                <button style={{ padding: '0.5rem 1.5rem', border: '1px solid rgba(90, 65, 56, 0.3)', background: 'transparent', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>查看详情</button>
              </div>
            </div>
          </div>
        </div>

        {/* 海关编码智能解析库 */}
        <div style={{ flex: '1 1 280px', minWidth: '260px', background: 'rgba(39, 29, 26, 0.6)', backdropFilter: 'blur(20px)', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span style={{ color: '#00dbe7', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>实时解析</span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem' }}>海关编码 (HS Code)<br />智能解析库</h3>
            <p style={{ fontSize: '0.75rem', color: '#e2bfb3', lineClamp: 3 }}>覆盖 200+ 国家与地区的最细粒度海关编码解析引擎，集成 RAG 增强模型确保合规申报。</p>
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ background: '#140c09', padding: '0.75rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '10px', color: '#a98a7f' }}>模型版本</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#00dbe7' }}>Vortex-7B-Alpha</span>
            </div>
            <button style={{ width: '100%', padding: '0.75rem', border: '1px solid rgba(0, 241, 254, 0.2)', background: 'transparent', fontSize: '0.75rem', fontWeight: 'bold', color: '#00dbe7', textTransform: 'uppercase', letterSpacing: '0.2em' }}>下载模型</button>
          </div>
        </div>

        {/* 生物医学研究文献索引 */}
        <div style={{ flex: '1 1 350px', minWidth: '300px', background: 'rgba(39, 29, 26, 0.6)', backdropFilter: 'blur(20px)', padding: '2rem', borderBottom: '2px solid #00f1fe' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>生物医学研究<br />文献索引</h3>
              <span style={{ fontSize: '10px', color: '#a98a7f', textTransform: 'uppercase', marginTop: '0.5rem', display: 'block' }}>Transformer 语义检索</span>
            </div>
            <span className="material-symbols-outlined" style={{ fontSize: '2.25rem', color: '#00f1fe', opacity: 0.5 }}>science</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', padding: '0.5rem 0', borderBottom: '1px solid rgba(90, 65, 56, 0.1)' }}>
              <span style={{ color: '#e2bfb3' }}>向量长度</span>
              <span style={{ fontWeight: 'bold' }}>1024-D</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', padding: '0.5rem 0', borderBottom: '1px solid rgba(90, 65, 56, 0.1)' }}>
              <span style={{ color: '#e2bfb3' }}>索引覆盖率</span>
              <span style={{ fontWeight: 'bold' }}>99.8%</span>
            </div>
          </div>
          <button style={{ width: '100%', padding: '0.5rem', background: '#3d322e', fontSize: '0.875rem', fontWeight: 'bold', transition: 'all 0.2s' }}>访问检索接口</button>
        </div>

        {/* 国际贸易法裁决案例库 */}
        <div style={{ flex: '2 1 500px', minWidth: '400px', background: '#231916', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://www.transparenttextures.com/patterns/carbon-fibre.png)', opacity: 0.1 }}></div>
          <div style={{ position: 'relative', zIndex: 10, padding: '2rem', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '2rem', height: '100%' }}>
            <div style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', backgroundColor: '#ffb4ab', animation: 'pulse 1.5s infinite' }}></div>
                  <span style={{ fontSize: '10px', color: '#ffb4ab', textTransform: 'uppercase', letterSpacing: '0.05em' }}>合规性优先</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>国际贸易法<br />裁决案例库</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <span style={{ background: '#3d322e', padding: '0.25rem 0.5rem', fontSize: '9px', fontWeight: 'bold' }}>txtai 集成</span>
                  <span style={{ background: '#3d322e', padding: '0.25rem 0.5rem', fontSize: '9px', fontWeight: 'bold' }}>PDF 解析</span>
                </div>
              </div>
              <button style={{ marginTop: '2rem', padding: '0.75rem 1.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.2s', fontSize: '0.875rem', fontWeight: 'bold', letterSpacing: '0.05em' }}>申请访问权限</button>
            </div>
            <div style={{ flex: '1 1 50%', background: '#140c09', padding: '1.5rem', border: '1px solid rgba(90, 65, 56, 0.2)' }}>
              <div style={{ fontSize: '10px', color: '#a98a7f', marginBottom: '1rem' }}>最新案例流 (LIVE_FEED)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ padding: '0.5rem', borderLeft: '2px solid #f5611b', background: 'rgba(39, 29, 26, 0.6)', fontSize: '11px' }}>
                  <div style={{ color: '#e2bfb3', marginBottom: '0.25rem' }}>2023-11-20 14:02</div>
                  <div style={{ fontWeight: 500 }}>WTO 争端解决机制：数字服务税案件...</div>
                </div>
                <div style={{ padding: '0.5rem', borderLeft: '2px solid #a98a7f', background: 'rgba(39, 29, 26, 0.6)', fontSize: '11px', opacity: 0.6 }}>
                  <div style={{ color: '#e2bfb3', marginBottom: '0.25rem' }}>2023-11-19 09:15</div>
                  <div style={{ fontWeight: 500 }}>海运物流延迟造成的合同违约判定...</div>
                </div>
                <div style={{ padding: '0.5rem', borderLeft: '2px solid #a98a7f', background: 'rgba(39, 29, 26, 0.6)', fontSize: '11px', opacity: 0.4 }}>
                  <div style={{ color: '#e2bfb3', marginBottom: '0.25rem' }}>2023-11-18 21:30</div>
                  <div style={{ fontWeight: 500 }}>区域全面经济伙伴关系协定 (RCEP) 关税...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(90, 65, 56, 0.2)', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '10px', fontWeight: 'bold', color: '#a98a7f', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <span>系统延迟: 12ms</span>
          <span>冗余等级: TIER-IV</span>
          <span>协议版本: OPENCLAW-V3.2</span>
        </div>
        <div style={{ color: 'rgba(241, 223, 216, 0.4)' }}>© 2024 知识星云节点 - 基于神经网络的行业数据分发平台</div>
      </footer>
    </div>
  );
};

export default KnowledgeMarket;