import { useId } from 'react';

/**
 * 案例示意图：六例六种图形（成长曲线 / 配置圆环 / 阶梯现金流 /
 * S 曲线回本 / 双池流向 / 波动对比），纯 SVG 相对图形，
 * 只表达结构与阶段，不标造精确收益数字；右上角统一标注「示意图」。
 */
const ACCENTS = ['#38BDF8', '#2DD4BF', '#FBBF24', '#A78BFA', '#34D399', '#F472B6'];

type Props = { index: number; lang: string };

export default function CaseViz({ index, lang }: Props) {
  const accent = ACCENTS[index % ACCENTS.length];
  const zh = lang === 'zh';
  const label = zh ? '示意图' : 'Illustrative';
  const L = (a: string, b: string) => (zh ? a : b);
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '');

  let body: React.ReactNode = null;
  switch (index % 6) {
    case 0: {
      // 教育金：平滑成长曲线 + 里程碑圆点
      const pts: [number, number][] = [[36, 88], [116, 72], [200, 50], [284, 28]];
      const stages = [L('缴费期', 'Paying'), L('积累期', 'Building'), L('教育金提取', 'Education'), L('继续复利', 'Compounding')];
      body = (
        <g>
          <path d="M36 96 C 90 92, 130 78, 178 60 C 226 42, 256 34, 284 28 L284 96 Z" fill={accent} opacity="0.16" />
          <path d="M36 88 C 80 84, 96 76, 116 72 C 150 65, 172 56, 200 50 C 236 42, 262 33, 284 28" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          {pts.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="5" fill="#0D2142" stroke={accent} strokeWidth="2.5" />
              <text x={x} y={112} textAnchor="middle" fontSize="11" fill="#CBD5E1">{stages[i]}</text>
            </g>
          ))}
          <line x1="16" y1="96" x2="304" y2="96" stroke="#7DD3FC" strokeOpacity="0.35" />
        </g>
      );
      break;
    }
    case 1: {
      // 配置拆分：圆环分段 + 图例
      const parts = [
        { w: 42, label: L('企业股权', 'Business'), color: '#64748B' },
        { w: 30, label: L('国内房产', 'Property'), color: '#38BDF8' },
        { w: 28, label: L('家庭底仓', 'Family base'), color: accent },
      ];
      const r = 34;
      const circ = 2 * Math.PI * r;
      let acc = 0;
      body = (
        <g>
          <circle cx="78" cy="62" r={r} fill="none" stroke="#1E4478" strokeWidth="17" />
          {parts.map((p, i) => {
            const len = (p.w / 100) * circ;
            const el = (
              <circle
                key={i}
                cx="78" cy="62" r={r} fill="none"
                stroke={p.color} strokeWidth="17"
                strokeDasharray={`${Math.max(0, len - 3)} ${circ - len + 3}`}
                strokeDashoffset={-acc}
                transform="rotate(-90 78 62)"
              />
            );
            acc += len;
            return el;
          })}
          <text x="78" y="67" textAnchor="middle" fontSize="11" fill="#E2E8F0">{L('资产结构', 'Mix')}</text>
          {parts.map((p, i) => (
            <g key={i}>
              <rect x="140" y={34 + i * 26} width="12" height="12" rx="3" fill={p.color} />
              <text x="160" y={44 + i * 26} fontSize="12" fill="#E2E8F0">{p.label}</text>
            </g>
          ))}
        </g>
      );
      break;
    }
    case 2: {
      // 隔代现金流：阶梯线 + 本金锁定带
      body = (
        <g>
          <path d="M24 78 H84 V62 H144 V48 H204 V36 H296" fill="none" stroke={accent} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
          {[54, 114, 174, 250].map((x, i) => (
            <circle key={i} cx={x} cy={[78, 62, 48, 36][i]} r="4.5" fill="#0D2142" stroke={accent} strokeWidth="2.5" />
          ))}
          <text x="54" y="66" textAnchor="middle" fontSize="11" fill="#E2E8F0">{L('逐年现金流', 'Yearly cash flow')}</text>
          <rect x="16" y="92" width="288" height="13" rx="6.5" fill={accent} opacity="0.32" />
          <text x="160" y="120" textAnchor="middle" fontSize="11" fill="#CBD5E1">{L('本金隔代锁定 · 孙辈 25 岁前不动用', 'Principal locked for grandchild')}</text>
        </g>
      );
      break;
    }
    case 3: {
      // S 曲线穿越回本线
      body = (
        <g>
          <line x1="16" y1="58" x2="304" y2="58" stroke="#FCD34D" strokeWidth="1.8" strokeDasharray="6 5" strokeOpacity="0.8" />
          <text x="20" y="50" fontSize="11" fill="#FCD34D">{L('回本线', 'Break-even')}</text>
          <path d="M24 92 C 90 90, 130 84, 168 58 C 206 32, 252 24, 296 20" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="168" cy="58" r="5.5" fill="#0D2142" stroke="#FCD34D" strokeWidth="2.5" />
          <text x="168" y="80" textAnchor="middle" fontSize="11" fill="#E2E8F0">{L('约第 10 年回本', 'Break-even ~yr 10')}</text>
          <text x="44" y="112" textAnchor="middle" fontSize="11" fill="#CBD5E1">{L('缴费期', 'Paying')}</text>
          <text x="272" y="112" textAnchor="middle" fontSize="11" fill="#CBD5E1">{L('教育金阶段', 'Education stage')}</text>
          <line x1="16" y1="98" x2="304" y2="98" stroke="#7DD3FC" strokeOpacity="0.35" />
        </g>
      );
      break;
    }
    case 4: {
      // 双池 + 流向箭头
      body = (
        <g>
          <rect x="18" y="34" width="118" height="62" rx="12" fill="#64748B" opacity="0.5" />
          <rect x="184" y="34" width="118" height="62" rx="12" fill={accent} opacity="0.55" />
          <path d="M142 58 H176 M168 50 L178 58 L168 66" fill="none" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M178 76 H144 M152 68 L142 76 L152 84" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="77" y="61" textAnchor="middle" fontSize="12" fill="#F1F5F9">{L('境内应急', 'Onshore')}</text>
          <text x="77" y="80" textAnchor="middle" fontSize="11" fill="#E2E8F0">{L('流动性池', 'Buffer pool')}</text>
          <text x="243" y="61" textAnchor="middle" fontSize="12" fill="#F1F5F9">{L('美元底仓', 'USD base')}</text>
          <text x="243" y="80" textAnchor="middle" fontSize="11" fill="#E2E8F0">{L('生息池', 'Yield pool')}</text>
          <text x="160" y="114" textAnchor="middle" fontSize="11" fill="#CBD5E1">{L('分池管理 · 按需调拨', 'Separate pools · move as needed')}</text>
        </g>
      );
      break;
    }
    default:
      // 波动收入 vs 稳定底仓
      body = (
        <g>
          <path d="M16 78 C 60 30, 96 100, 140 52 S 240 30, 304 62" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="5 5" />
          <path d="M16 92 C 90 88, 190 62, 304 30" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <text x="70" y="24" fontSize="11" fill="#CBD5E1">{L('波动收入', 'Variable income')}</text>
          <text x="212" y="112" fontSize="11" fill="#E2E8F0">{L('稳定底仓', 'Steady base')}</text>
        </g>
      );
  }

  return (
    <svg viewBox="0 0 320 126" className="w-full h-auto" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`caseviz-dawn-${gid}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E4478" stopOpacity="0.55" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="318" height="124" rx="12" fill={`url(#caseviz-dawn-${gid})`} stroke="#7DD3FC" strokeOpacity="0.25" />
      <text x="306" y="18" textAnchor="end" fontSize="10" fill="#94A3B8">{label}</text>
      {body}
    </svg>
  );
}
