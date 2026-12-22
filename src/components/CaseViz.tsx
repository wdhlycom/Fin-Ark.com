/**
 * 案例示意图：纯 SVG 相对图形（成长柱 / 配置拆分 / 现金流），
 * 只表达结构与阶段，不标造精确收益数字；右上角统一标注「示意图」。
 */
const ACCENTS = ['#38BDF8', '#2DD4BF', '#FBBF24', '#A78BFA', '#34D399', '#F472B6'];

type Props = { index: number; lang: string };

export default function CaseViz({ index, lang }: Props) {
  const accent = ACCENTS[index % ACCENTS.length];
  const zh = lang === 'zh';
  const label = zh ? '示意图' : 'Illustrative';
  const L = (a: string, b: string) => (zh ? a : b);

  const bars = (heights: number[], labels: string[]) => (
    <g>
      {heights.map((h, i) => {
        const w = 44;
        const x = 24 + i * ((320 - 48 - w) / Math.max(1, heights.length - 1));
        return (
          <g key={i}>
            <rect x={x} y={92 - h} width={w} height={h} rx={5} fill={accent} opacity={0.35 + (i / heights.length) * 0.65} />
            <text x={x + w / 2} y={108} textAnchor="middle" fontSize="11" fill="#CBD5E1">{labels[i]}</text>
          </g>
        );
      })}
      <line x1="14" y1="92" x2="306" y2="92" stroke="#7DD3FC" strokeOpacity="0.35" />
    </g>
  );

  const split = (parts: { w: number; label: string; color: string }[]) => {
    let x = 16;
    return (
      <g>
        {parts.map((p, i) => {
          const w = (p.w / 100) * 288;
          const el = (
            <g key={i}>
              <rect x={x} y={38} width={Math.max(0, w - 3)} height={30} rx={6} fill={p.color} opacity={0.85} />
              <text x={x + w / 2} y={88} textAnchor="middle" fontSize="11" fill="#CBD5E1">{p.label}</text>
            </g>
          );
          x += w;
          return el;
        })}
      </g>
    );
  };

  let body: React.ReactNode = null;
  switch (index % 6) {
    case 0:
      body = bars([26, 44, 66, 84], [L('缴费期', 'Paying'), L('积累期', 'Building'), L('教育金提取', 'Education'), L('继续复利', 'Compounding')]);
      break;
    case 1:
      body = split([
        { w: 42, label: L('企业股权', 'Business'), color: '#64748B' },
        { w: 30, label: L('国内房产', 'Property'), color: '#38BDF8' },
        { w: 28, label: L('家庭底仓', 'Family base'), color: accent },
      ]);
      break;
    case 2:
      body = (
        <g>
          <rect x="16" y="76" width="288" height="14" rx="7" fill={accent} opacity="0.35" />
          <text x="160" y="108" textAnchor="middle" fontSize="11" fill="#CBD5E1">{L('本金隔代锁定 · 孙辈 25 岁前不动用', 'Principal locked for grandchild')}</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={36 + i * 56} y={34} width={30} height={30} rx={6} fill={accent} opacity={0.9} />
              <text x={51 + i * 56} y={26} textAnchor="middle" fontSize="11" fill="#E2E8F0">{L('现金流', 'Cash')}</text>
            </g>
          ))}
        </g>
      );
      break;
    case 3:
      body = bars([30, 52, 82], [L('缴费期', 'Paying'), L('约第 10 年回本', 'Break-even ~yr 10'), L('教育金阶段', 'Education stage')]);
      break;
    case 4:
      body = split([
        { w: 40, label: L('境内应急流动性', 'Onshore buffer'), color: '#64748B' },
        { w: 60, label: L('美元生息底仓', 'USD base'), color: accent },
      ]);
      break;
    default:
      body = (
        <g>
          <path d="M16 78 C 60 30, 96 96, 140 52 S 240 30, 304 62" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 5" />
          <path d="M16 88 C 90 84, 190 58, 304 30" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <text x="70" y="24" fontSize="11" fill="#CBD5E1">{L('波动收入', 'Variable income')}</text>
          <text x="212" y="104" fontSize="11" fill="#E2E8F0">{L('稳定底仓', 'Steady base')}</text>
        </g>
      );
  }

  return (
    <svg viewBox="0 0 320 118" className="w-full h-auto" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`caseviz-dawn-${index}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E4478" stopOpacity="0.55" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="318" height="116" rx="12" fill={`url(#caseviz-dawn-${index})`} stroke="#7DD3FC" strokeOpacity="0.25" />
      <text x="306" y="18" textAnchor="end" fontSize="10" fill="#94A3B8">{label}</text>
      {body}
    </svg>
  );
}
