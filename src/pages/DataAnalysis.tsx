import { useEffect, useRef } from 'react';

const DataAnalysis: React.FC = () => {
  const requestChartRef = useRef<HTMLCanvasElement>(null);
  const responseTimeChartRef = useRef<HTMLCanvasElement>(null);
  const costChartRef = useRef<HTMLCanvasElement>(null);
  const mainTrendChartRef = useRef<HTMLCanvasElement>(null);

  // 绘制迷你图函数...
  const drawMiniChart = (canvas: HTMLCanvasElement | null, color: string, points: number[]) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width = canvas.offsetWidth * 2;
    const h = canvas.height = canvas.offsetHeight * 2;

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;

    const step = w / (points.length - 1);
    ctx.moveTo(0, h - (points[0] * h));

    points.forEach((p, i) => {
      ctx.lineTo(i * step, h - (p * h));
    });
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, color.replace('1)', '0.1)'));
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fill();
  };

  const drawMainChart = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width = canvas.offsetWidth * 2;
    const h = canvas.height = canvas.offsetHeight * 2;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i < 6; i++) {
      const y = (h / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const points = [0.2, 0.4, 0.35, 0.6, 0.55, 0.8, 0.7, 0.85, 0.9, 0.82, 0.95];
    const step = w / (points.length - 1);

    ctx.beginPath();
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 6;
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#22d3ee';
    ctx.moveTo(0, h - (points[0] * h * 0.7));

    points.forEach((p, i) => {
      ctx.lineTo(i * step, h - (p * h * 0.7));
    });
    ctx.stroke();

    ctx.shadowBlur = 0;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(34, 211, 238, 0.2)');
    grad.addColorStop(1, 'transparent');
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = '#ff4444';
    ctx.lineWidth = 2;
    ctx.moveTo(0, h - 20);
    points.forEach((_, i) => {
      const noise = (Math.random() - 0.5) * 40;
      ctx.lineTo(i * step, h - 40 + noise);
    });
    ctx.stroke();
  };

  useEffect(() => {
    drawMiniChart(requestChartRef.current, '#ec5b13', [0.3, 0.5, 0.4, 0.7, 0.6, 0.9, 0.85]);
    drawMiniChart(responseTimeChartRef.current, '#ef4444', [0.8, 0.7, 0.85, 0.6, 0.5, 0.55, 0.4]);
    drawMiniChart(costChartRef.current, '#94a3b8', [0.4, 0.45, 0.42, 0.48, 0.44, 0.46, 0.45]);
    drawMainChart(mainTrendChartRef.current);
  }, []);

  return (
    <div style={{ padding: '1rem 2rem 2rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* 头部区域：标题 + 日期选择器同行 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span style={{ padding: '0.125rem 0.375rem', background: 'rgba(236, 91, 19, 0.2)', color: '#ec5b13', fontSize: '0.625rem', fontWeight: 'bold', borderRadius: '0.25rem', textTransform: 'uppercase' }}>Console</span>
            <span style={{ color: '#6b7280', fontSize: '0.625rem', textTransform: 'uppercase' }}>v2.4.0</span>
          </div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: 'white', marginBottom: '0.25rem' }}>
            数据分析 <span style={{ color: '#ec5b13' }}>Data Analysis</span>
          </h1>
          <div style={{ width: '6rem', height: '0.25rem', background: 'linear-gradient(to right, #ec5b13, transparent)', borderRadius: '9999px', marginTop: '0.5rem', marginBottom: '0.5rem' }}></div>
          <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>实时监控集群性能、请求量及成本消耗</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', padding: '0.25rem', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)' }}>
          <button style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', borderRadius: '0.5rem', background: 'rgba(236, 91, 19, 0.2)', color: '#ec5b13', fontWeight: '500', border: '1px solid rgba(236, 91, 19, 0.3)' }}>最近7天</button>
          <button style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', borderRadius: '0.5rem', color: '#9ca3af', transition: 'color 0.2s' }}>最近30天</button>
          <button style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', borderRadius: '0.5rem', color: '#9ca3af', transition: 'color 0.2s' }}>自定义范围</button>
          <div style={{ padding: '0.5rem 0.75rem', borderLeft: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af', fontSize: '0.875rem' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            2023.10.20 - 2023.10.27
          </div>
        </div>
      </div>

      {/* 顶部三张卡片（flex 并排，文字左对齐） */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ flex: '1 1 0%', minWidth: '250px', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(236, 91, 19, 0.3)', boxShadow: '0 0 15px rgba(236,91,19,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>请求量统计</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginTop: '0.25rem' }}>1,284,502</h3>
            </div>
            <span style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>+12.5%</span>
          </div>
          <div style={{ height: '8rem', width: '100%', marginTop: '1rem', position: 'relative', overflow: 'hidden' }}>
            <canvas ref={requestChartRef} style={{ width: '100%', height: '100%' }}></canvas>
          </div>
        </div>
        <div style={{ flex: '1 1 0%', minWidth: '250px', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(236, 91, 19, 0.3)', boxShadow: '0 0 15px rgba(236,91,19,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>平均响应时间</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginTop: '0.25rem' }}>124 ms</h3>
            </div>
            <span style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>-4.2%</span>
          </div>
          <div style={{ height: '8rem', width: '100%', marginTop: '1rem', position: 'relative', overflow: 'hidden' }}>
            <canvas ref={responseTimeChartRef} style={{ width: '100%', height: '100%' }}></canvas>
          </div>
        </div>
        <div style={{ flex: '1 1 0%', minWidth: '250px', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(236, 91, 19, 0.3)', boxShadow: '0 0 15px rgba(236,91,19,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '0.875rem' }}>估算成本 (USD)</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginTop: '0.25rem' }}>$458.12</h3>
            </div>
            <span style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af', fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>稳定</span>
          </div>
          <div style={{ height: '8rem', width: '100%', marginTop: '1rem', position: 'relative', overflow: 'hidden' }}>
            <canvas ref={costChartRef} style={{ width: '100%', height: '100%' }}></canvas>
          </div>
        </div>
      </div>

      {/* 中间区域：图表 + 日志（并排） */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
        {/* 流量趋势分析图表 */}
        <div style={{ flex: '3 1 0%', minWidth: '300px', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid rgba(236, 91, 19, 0.3)', boxShadow: '0 0 15px rgba(236,91,19,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '0.5rem', height: '0.5rem', borderRadius: '9999px', backgroundColor: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }}></span>
              流量趋势分析
            </h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#9ca3af' }}>
                <span style={{ width: '0.75rem', height: '0.75rem', backgroundColor: 'rgba(34,211,238,0.4)', borderRadius: '0.125rem' }}></span> 成功请求
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#9ca3af' }}>
                <span style={{ width: '0.75rem', height: '0.75rem', backgroundColor: 'rgba(239,68,68,0.4)', borderRadius: '0.125rem' }}></span> 失败请求
              </div>
            </div>
          </div>
          <div style={{ height: '24rem', width: '100%', position: 'relative' }}>
            <canvas ref={mainTrendChartRef} style={{ width: '100%', height: '100%' }}></canvas>
          </div>
        </div>

        {/* 错误日志区域 */}
        <div style={{ flex: '2 1 0%', minWidth: '280px', display: 'flex', flexDirection: 'column', borderRadius: '1rem', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)', border: '1px solid rgba(236, 91, 19, 0.3)' }}>
          <div style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '0.875rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#d1d5db' }}>错误日志 (ERROR LOGS)</h2>
            <span style={{ display: 'flex', width: '0.5rem', height: '0.5rem', borderRadius: '9999px', animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite', backgroundColor: '#ec5b13', boxShadow: '0 0 8px #ec5b13' }}></span>
          </div>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.4)', padding: '1rem', fontFamily: 'monospace', fontSize: '0.75rem', lineHeight: '1.625', overflowY: 'auto', height: '500px' }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#6b7280' }}>[2023-10-27 14:20:11]</span>
              <span style={{ color: '#f87171', fontWeight: 'bold', marginLeft: '0.5rem' }}>ERROR:</span>
              <span style={{ color: '#d1d5db', fontStyle: 'italic', marginLeft: '0.5rem' }}>Failed to fetch API key 'sk-proj-xxx'</span>
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#6b7280' }}>[2023-10-27 14:21:05]</span>
              <span style={{ color: '#facc15', fontWeight: 'bold', marginLeft: '0.5rem' }}>WARN:</span>
              <span style={{ color: '#d1d5db', marginLeft: '0.5rem' }}>Rate limit approaching (85%) for endpoint /v1/crawler</span>
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#6b7280' }}>[2023-10-27 14:22:45]</span>
              <span style={{ color: '#f87171', fontWeight: 'bold', marginLeft: '0.5rem' }}>ERROR:</span>
              <span style={{ color: '#d1d5db', marginLeft: '0.5rem' }}>Gateway Timeout (504) on node worker-us-east-1</span>
            </div>
            <div style={{ marginBottom: '0.5rem', color: '#4b5563' }}>... previous 42 logs hidden ...</div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#6b7280' }}>[2023-10-27 15:05:22]</span>
              <span style={{ color: '#60a5fa', fontWeight: 'bold', marginLeft: '0.5rem' }}>INFO:</span>
              <span style={{ color: '#d1d5db', marginLeft: '0.5rem' }}>Auto-scaling group expanded to 8 nodes</span>
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#6b7280' }}>[2023-10-27 15:08:12]</span>
              <span style={{ color: '#f87171', fontWeight: 'bold', marginLeft: '0.5rem' }}>ERROR:</span>
              <span style={{ color: '#d1d5db', marginLeft: '0.5rem' }}>Invalid selector '.main-content' on task T-9928</span>
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ color: '#6b7280' }}>[2023-10-27 15:10:00]</span>
              <span style={{ color: '#4ade80', fontWeight: 'bold', marginLeft: '0.5rem' }}>DEBUG:</span>
              <span style={{ color: '#d1d5db', marginLeft: '0.5rem' }}>Memory dump completed for PID 4521</span>
            </div>
            <div style={{ animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite', borderLeft: '2px solid #ec5b13', paddingLeft: '0.5rem', marginTop: '1rem', color: '#ec5b13' }}>
              _ Waiting for new logs...
            </div>
          </div>
          <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between' }}>
            <button style={{ fontSize: '0.625rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2"/></svg>
              清除日志
            </button>
            <button style={{ fontSize: '0.625rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'white'} onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeWidth="2"/></svg>
              导出 CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataAnalysis;