import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, UserCircle, AlertTriangle, GitBranch, BarChart3 } from 'lucide-react';
import { useLang } from '../LangContext';
import CaseViz from './CaseViz';
import { openConsult } from './Consultation';

/**
 * 案例弹窗：通过 Portal 挂到 document.body，避免被首页 main 的入场动画
 * transform 困住导致 fixed 按页面而非视口定位（此前弹窗不居中的根因）。
 * grid place-items-center 真居中；卡片 max-h 限高、内部滚动，移动端同样成立。
 */
export default function CaseModal({ idx, onClose }: { idx: number; onClose: () => void }) {
  const { t, lang } = useLang();
  const c = t.cases.items[idx];
  const labels = t.cases.modalLabels;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    // 锁滚动并补偿滚动条宽度，避免页面横向跳动
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
    };
  }, [onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-navy-950/85 backdrop-blur-sm animate-fade-in p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <div
        className="relative w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-navy-900 via-[#2A2440] to-ember-900 border border-ember-400/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex items-center justify-center w-9 h-9 rounded-full bg-navy-800 border border-slate-700/60 text-slate-300 hover:text-white hover:border-gold-500/60 transition-colors"
          aria-label={t.cases.modalClose}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-10">
          <span className="text-sm tracking-[0.2em] text-ember-300 uppercase">{c.tag}</span>
          <h3 className="mt-3 font-serif-display text-2xl md:text-3xl text-white leading-snug">
            {c.title}
          </h3>
        </div>

        <div className="mt-8 space-y-6">
          <ModalSection icon={<UserCircle className="w-4 h-4" />} label={labels.profile} value={c.modalProfile} />
          <ModalSection icon={<AlertTriangle className="w-4 h-4" />} label={labels.risk} value={c.modalRisk} />
          <ModalSection icon={<GitBranch className="w-4 h-4" />} label={labels.architecture} value={c.modalArchitecture} />
          <ModalSection icon={<BarChart3 className="w-4 h-4" />} label={labels.outcome} value={c.modalOutcome} accent />
        </div>

        <div className="mt-10 pt-6 border-t border-ember-400/25">
          <div className="mb-3 text-sm tracking-[0.2em] text-ember-300 uppercase">
            {lang === 'zh' ? '配置示意' : 'Illustration'}
          </div>
          <CaseViz index={idx} lang={lang} />
        </div>

        <div className="mt-8 rounded-2xl border border-ember-400/35 bg-gradient-to-r from-ember-700/25 via-navy-900/40 to-gold-500/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <div className="font-serif-display text-xl text-white">
              {lang === 'zh' ? '您的情况接近这一类？' : 'Does this look like your situation?'}
            </div>
            <p className="mt-1.5 text-base text-slate-300 leading-relaxed">
              {lang === 'zh'
                ? '先免费分析您手里的保单——保证部分、回本年份、退保损失，看清再决定。'
                : 'Start with a free analysis of your existing policy before deciding anything.'}
            </p>
          </div>
          <button
            onClick={() => {
              onClose();
              openConsult(`【来源：案例${String(idx + 1).padStart(2, '0')} ${c.title}】`);
            }}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-ember-500 to-gold-600 text-white font-semibold hover:shadow-gold-glow transition-all"
          >
            {lang === 'zh' ? '免费分析我的保单' : 'Analyse my policy free'}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function ModalSection({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <div className={`flex items-center gap-2 text-sm uppercase tracking-[0.15em] ${accent ? 'text-gold-400' : 'text-slate-400'}`}>
        {icon}
        {label}
      </div>
      <p className={`mt-2.5 text-base leading-[1.9] ${accent ? 'text-gold-200/90' : 'text-slate-300'}`}>
        {value}
      </p>
    </div>
  );
}
