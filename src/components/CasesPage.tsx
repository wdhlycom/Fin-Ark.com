import { useState } from 'react';
import { ArrowLeft, Briefcase, Target, CheckCircle2, ArrowRight } from 'lucide-react';
import { useLang } from '../LangContext';
import NavLink from './NavLink';
import CaseViz from './CaseViz';
import CaseModal from './CaseModal';

export default function CasesPage() {
  const { t, lang } = useLang();
  const [modalIdx, setModalIdx] = useState<number | null>(null);


  const closeModal = () => setModalIdx(null);

  return (
    <div className="relative min-h-screen bg-radial-navy pt-28 pb-24">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        <NavLink
          href="/"
          className="inline-flex items-center gap-2 text-base text-slate-300 hover:text-gold-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.articlePage.backLabel}
        </NavLink>

        <div className="mt-8 max-w-3xl">
          <div className="text-sm tracking-[0.3em] text-gold-500 uppercase">
            {t.cases.eyebrow}
          </div>
          <h1 className="mt-4 font-serif-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
            {t.cases.title}
          </h1>
          <p className="mt-4 text-slate-300 text-[17px] leading-[1.85]">{t.cases.subtitle}</p>
        </div>

        <div className="mt-12 space-y-6">
          {t.cases.items.map((c, i) => (
            <button
              type="button"
              key={i}
              onClick={() => setModalIdx(i)}
              aria-label={c.title}
              className="group relative grid w-full text-left cursor-pointer md:grid-cols-12 gap-6 p-7 lg:p-9 rounded-2xl border border-sky-300/25 bg-gradient-to-br from-navy-800/70 to-navy-900/60 hover:border-gold-400/60 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 transition-all overflow-hidden backdrop-blur-md"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600" />
              <div className="md:col-span-4 flex flex-col">
                <span className="text-sm tracking-[0.2em] text-gold-400 uppercase">{c.tag}</span>
                <h3 className="mt-3 font-serif-display text-2xl text-white leading-snug">
                  {c.title}
                </h3>
                <div className="mt-4 flex items-start gap-2 text-base text-slate-300">
                  <Briefcase className="w-4 h-4 mt-0.5 text-gold-500/70 shrink-0" />
                  <span>{c.profile}</span>
                </div>
              </div>
              <div className="md:col-span-4 flex items-center">
                <CaseViz index={i} lang={lang} />
              </div>
              <div className="md:col-span-4 grid gap-5">
                <CaseField icon={<Briefcase className="w-4 h-4" />} label="Structure" value={c.structure} />
                <CaseField icon={<Target className="w-4 h-4" />} label="Goal" value={c.goal} />
                <CaseField icon={<CheckCircle2 className="w-4 h-4" />} label="Outcome" value={c.outcome} accent />
              </div>

              <div className="md:col-span-12 pt-2">
                <span className="inline-flex items-center gap-2 text-base font-semibold text-gold-300">
                  {t.cases.viewSolution}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {modalIdx !== null && (
        <CaseModal idx={modalIdx} onClose={closeModal} />
      )}
    </div>
  );
}

function CaseField({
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
      <div className={`flex items-center gap-1.5 text-sm uppercase tracking-wider ${accent ? 'text-gold-400' : 'text-slate-400'}`}>
        {icon}
        {label}
      </div>
      <p className={`mt-2 text-base leading-relaxed ${accent ? 'text-gold-200/90' : 'text-slate-300'}`}>
        {value}
      </p>
    </div>
  );
}
