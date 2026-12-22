import { useState } from 'react';
import { useLang } from '../LangContext';
import { Briefcase, ArrowRight } from 'lucide-react';
import NavLink from './NavLink';
import CaseViz from './CaseViz';
import CaseModal from './CaseModal';

export default function CaseStudies() {
  const { t, lang } = useLang();
  const items = t.cases.items;
  const featuredIdx = t.cases.featuredId
    ? Math.max(0, items.findIndex((i) => i.id === t.cases.featuredId))
    : 0;
  const c = items[featuredIdx];

  const [modalIdx, setModalIdx] = useState<number | null>(null);


  const closeModal = () => setModalIdx(null);

  return (
    <section id="archives" className="relative py-14 lg:py-20 bg-[linear-gradient(180deg,#0D2142_0%,#26264A_45%,#38243A_72%,#0D2142_100%)] overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="text-sm tracking-[0.3em] text-ember-300 uppercase">
            {t.cases.eyebrow}
          </div>
          <h2 className="mt-4 font-serif-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
            <NavLink href="/cases" className="hover:text-gold-200 transition-colors">
              {t.cases.title}
            </NavLink>
          </h2>
          <p className="mt-4 text-slate-300 text-[17px] leading-[1.85]">{t.cases.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => setModalIdx(featuredIdx)}
          aria-label={c.title}
          className="mt-10 relative grid w-full text-left cursor-pointer lg:grid-cols-3 gap-6 p-7 lg:p-9 rounded-2xl border border-sky-300/25 bg-gradient-to-br from-navy-800/70 to-navy-900/60 hover:border-ember-400/70 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-all overflow-hidden backdrop-blur-md"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 via-ember-500 to-ember-700" />
          <div className="flex flex-col">
            <span className="text-sm tracking-[0.2em] text-gold-400 uppercase">{c.tag}</span>
            <h3 className="mt-3 font-serif-display text-2xl text-white leading-snug">
              {c.title}
            </h3>
            <div className="mt-4 flex items-start gap-2 text-base text-slate-300">
              <Briefcase className="w-4 h-4 mt-0.5 text-gold-500/70 shrink-0" />
              <span>{c.profile}</span>
            </div>
          </div>
          <div className="flex items-center">
            <CaseViz index={featuredIdx} lang={lang} />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-base text-slate-200 leading-relaxed">{c.outcome}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-gold-300 group/btn self-start">
              {t.cases.viewSolution}
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>

        <div className="mt-8">
          <NavLink
            href="/cases"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-gold-500/60 text-gold-300 font-semibold hover:bg-gold-500 hover:text-navy-950 transition-colors group/btn"
          >
            {lang === 'zh' ? `查看全部 ${items.length} 个示意案例 →` : `View all ${items.length} illustrative cases →`}
          </NavLink>
        </div>
      </div>

      {modalIdx !== null && (
        <CaseModal idx={modalIdx} onClose={closeModal} />
      )}
    </section>
  );
}

