import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLang } from '../LangContext';
import HeroChart from './HeroChart';
import NavLink from './NavLink';
import { openConsult } from './Consultation';

export default function Hero({
  onExplore,
  onConsult,
}: {
  onExplore: () => void;
  onConsult: () => void;
}) {
  const { t, lang } = useLang();

  return (
    <section className="relative bg-radial-navy overflow-hidden pt-20">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gold-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-navy-600/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-180px] left-1/3 w-[720px] h-[420px] rounded-full bg-ember-500/25 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full bg-ember-600/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 pt-10 lg:pt-14 pb-16 lg:pb-24 grid lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-3 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-sm tracking-[0.2em] text-gold-300 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            {t.hero.eyebrow}
          </div>

          <h1 className="mt-6 mb-5 font-serif-display text-3xl md:text-4xl lg:text-5xl leading-[1.4] text-white text-balance">
            {t.hero.title}{' '}
            <span className="dawn-gradient-text">{t.hero.titleAccent}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base md:text-[17px] text-slate-200 leading-[1.85]">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={onConsult}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 font-semibold hover:shadow-gold-glow transition-all"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onExplore}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-slate-600/60 text-slate-200 hover:border-ember-400/70 hover:text-ember-200 transition-all"
            >
              {t.hero.ctaSecondary}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-2xl">
            {[
              { label: t.hero.stat1Label, value: t.hero.stat1Value },
              { label: t.hero.stat2Label, value: t.hero.stat2Value },
              { label: t.hero.stat3Label, value: t.hero.stat3Value },
            ].map((s, i) => (
              <div key={i} className="border-l border-ember-400/40 pl-4">
                <div className="text-sm text-sky-200/90 tracking-[0.2em]">{s.label}</div>
                <div className="mt-1.5 font-serif-display text-xl md:text-2xl text-gold-300 leading-snug whitespace-pre-line">
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* 三类人群分流：第一屏对号入座 */}
          <div className="mt-10 grid sm:grid-cols-3 gap-3 max-w-2xl">
            <button
              onClick={() => openConsult('【来源：首屏-已有保单】')}
              className="group text-left p-4 rounded-xl border border-ember-400/45 bg-ember-700/20 backdrop-blur-md hover:border-ember-300 hover:bg-ember-700/30 transition-all"
            >
              <span className="block text-base font-semibold text-white">
                {lang === 'zh' ? '已有保单想看清' : 'Review my policy'}
              </span>
              <span className="mt-1 block text-sm text-ember-200/90">
                {lang === 'zh' ? '免费分析保证与回本 →' : 'Free policy analysis →'}
              </span>
            </button>
            <NavLink
              href="/insurance"
              className="group block p-4 rounded-xl border border-gold-500/45 bg-gold-500/10 backdrop-blur-md hover:border-gold-400 hover:bg-gold-500/15 transition-all"
            >
              <span className="block text-base font-semibold text-white">
                {lang === 'zh' ? '准备资金出海' : 'Move capital offshore'}
              </span>
              <span className="mt-1 block text-sm text-gold-300/90">
                {lang === 'zh' ? '先看海外保险底仓 →' : 'Start with insurance →'}
              </span>
            </NavLink>
            <NavLink
              href="/account"
              className="group block p-4 rounded-xl border border-sky-300/40 bg-sky-400/10 backdrop-blur-md hover:border-sky-200 hover:bg-sky-400/15 transition-all"
            >
              <span className="block text-base font-semibold text-white">
                {lang === 'zh' ? '想开港新账户' : 'Open HK/SG account'}
              </span>
              <span className="mt-1 block text-sm text-sky-200/90">
                {lang === 'zh' ? '开户与维护流程 →' : 'Account process →'}
              </span>
            </NavLink>
          </div>
        </div>

        <div className="lg:col-span-2 animate-fade-in">
          <HeroChart title={t.hero.chartTitle} caption={t.hero.chartCaption} />
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent via-[#4A2630]/55 to-[#0D2142] pointer-events-none" />
    </section>
  );
}
