import type { CSSProperties } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import { ArrowLeft, FileText, Calendar, ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { useLang } from '../LangContext';
import { type SectionId } from '../i18n';
import { SECTION_HEADER } from '../sectionHeaderText';
import { getTheme, themeVars } from '../sectionTheme';
import { articleToPath, viewToPath } from '../nav';
import { SECTION_CATEGORIES, categoryLabel as catLabel } from '../sections';
import { SECTION_CITATIONS } from '../seo';
import { TOPIC_PAGES, topicCopy, topicToPath, topicsForArticle } from '../data/topicPages';
import { sectionIntro } from '../data/sectionIntros';
import NavLink from './NavLink';
import SectionHeader from './SectionHeader';
import FunnelCTA from './FunnelCTA';
import { AUTHOR, authorCopy } from '../author';

export default function ArticlePage({
  section,
  articleId,
  categorySlug,
  onConsult,
}: {
  section: SectionId;
  articleId?: string;
  categorySlug?: string;
  onConsult: () => void;
}) {
  const { t, lang } = useLang();
  const allArticles = t.articles[section] ?? [];
  const articles = categorySlug ? allArticles.filter((a) => a.category === categorySlug) : allArticles;
  const theme = getTheme(section);
  const vars = themeVars(theme);

  // 四大主板块页头统一文案（中文精确版，已剔除内部草稿词）；非中文回退到 i18n。
  const sh = lang === 'zh' ? SECTION_HEADER[section] : undefined;
  // 板块正文导语：各语言各自撰写，随页面一起预渲染，补上原先过薄的列表页正文。
  const intro = sectionIntro(lang, section);

  const article = articleId
    ? articles.find((a) => (a.slug ?? a.id) === articleId) ??
      articles.find((a) => a.id === articleId)
    : undefined;


  // Reader view（文章详情，支持深链 /a/<section>/<id>）
  if (article) {
    const c = authorCopy(lang);
    const citations = SECTION_CITATIONS[section] ?? [];

    return (
      <div className="relative min-h-screen pt-28 pb-24" style={{ background: theme.pageBg }}>
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="relative max-w-[800px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* 面包屑：首页 / 板块（只列到所在目录，不含文章名） */}
          <nav
            aria-label="breadcrumb"
            className="flex flex-wrap items-center gap-2 text-base text-slate-400"
          >
            <NavLink
              href="/"
              style={vars}
              className="inline-flex items-center gap-1.5 hover:text-[color:var(--accent)] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.nav.home}
            </NavLink>
            <span className="text-slate-600">/</span>
            <NavLink
              href={viewToPath(section)}
              style={vars}
              className="hover:text-[color:var(--accent)] transition-colors"
            >
              {t.nav[section]}
            </NavLink>
          </nav>

          <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
            <FileText className="w-3.5 h-3.5" />
            <span>{t.nav[section]}</span>
            <span className="mx-1">·</span>
            <Calendar className="w-3.5 h-3.5" />
            <span>{article.date}</span>
          </div>

          <h1 className="mt-4 font-serif-display text-xl md:text-2xl lg:text-3xl text-white leading-tight text-balance">
            {article.title}
          </h1>
          <div className="mt-3 text-base tracking-[0.15em] uppercase" style={{ color: theme.accent }}>
            {article.subtitle}
          </div>

          {/* 作者 byline（E-E-A-T 可见署名） */}
          <div className="mt-8 flex items-center gap-3">
            <img
              src={AUTHOR.photo}
              alt={lang === 'zh' ? `${c.name}形象照` : `Portrait of ${c.name}`}
              className="w-11 h-11 rounded-full object-cover ring-1 ring-white/15"
              loading="lazy"
            />
            <div>
              <div className="text-base text-slate-100">
                {c.name}
                <span className="text-slate-400"> · {c.jobTitle}</span>
              </div>
              <div className="text-sm text-slate-500">{c.org}</div>
            </div>
          </div>

          <div className="mt-10 h-px hairline" />

          <article className="mt-10 space-y-8">
            {article.body.map((sec, i) => (
              <section key={i} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                {sec.h && <h2 className="font-serif-display text-xl md:text-2xl text-gold-200">{sec.h}</h2>}
                <div className={`mt-3 text-slate-300 leading-[1.9] text-[17px] md-body ${sec.h ? '' : 'mt-0'}`}>
                  <ReactMarkdown rehypePlugins={[rehypeRaw]}>{sec.p}</ReactMarkdown>
                </div>
              </section>
            ))}
          </article>

          {/* 作者卡 + 合规披露（E-E-A-T） */}
          <aside className="mt-14 p-6 rounded-2xl border border-gold-500/20 bg-navy-900/60 backdrop-blur-md">
            <div className="flex items-start gap-4">
              <img
                src={AUTHOR.photo}
                alt={lang === 'zh' ? `${c.name}形象照` : `Portrait of ${c.name}`}
                className="w-16 h-16 rounded-full object-cover ring-1 ring-white/15 shrink-0"
                loading="lazy"
              />
              <div>
                <div className="font-serif-display text-lg text-white">
                  {c.name}
                  <span className="ml-2 text-sm tracking-[0.15em] uppercase font-sans" style={{ color: theme.accent }}>
                    {c.jobTitle}
                  </span>
                </div>
                <div className="text-sm text-slate-500">{c.org}</div>
                <p className="mt-2.5 text-base text-slate-400 leading-relaxed">{c.bio}</p>
              </div>
            </div>
            <p className="mt-4 pt-4 border-t border-white/10 text-sm text-slate-500 leading-relaxed">
              {c.disclosure}
            </p>
          </aside>

          {/* 资料来源（E-E-A-T 可见引用）：复用 seo.ts 的板块监管来源，正文里让读者可见可点 */}
          {citations.length > 0 && (
            <section className="mt-8" aria-label={t.articlePage.sourcesTitle}>
              <h2 className="font-serif-display text-lg text-gold-200">
                {t.articlePage.sourcesTitle}
              </h2>
              <p className="mt-2 text-base text-slate-500 leading-relaxed">
                {t.articlePage.sourcesHint}
              </p>
              <ul className="mt-4 space-y-2">
                {citations.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 text-base text-slate-300 hover:text-[color:var(--accent)] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                      <span>{s.name}</span>
                      <span className="text-slate-500 break-all">{s.url}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 专题延伸阅读：让专题页从它收录的文章获得内链，而非只靠 sitemap 被发现 */}
          {topicsForArticle(article.id).map((tp) => {
            const tc = topicCopy(tp.id, lang);
            return (
              <NavLink
                key={tp.id}
                href={topicToPath(tp.id)}
                style={vars}
                className="theme-card group block p-6 mt-8"
              >
                <div
                  className="flex items-center gap-2 text-sm tracking-[0.15em] uppercase"
                  style={{ color: theme.accent }}
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  {tc.subtitle}
                </div>
                <h2 className="mt-2 font-serif-display text-xl text-white leading-snug">
                  {tc.title}
                </h2>
                <p className="mt-2 text-base text-slate-400 leading-relaxed line-clamp-2">
                  {tc.intro}
                </p>
                <div className="mt-4 flex items-center gap-2 text-base card-cta">
                  {t.articlePage.readMore}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </NavLink>
            );
          })}


          <FunnelCTA t={t} onConsult={onConsult} />
        </div>
      </div>
    );
  }


  const pillar = allArticles.find((a) => a.pin && (a.order ?? 99) === 0);
  const showPillarTop = !!pillar && (!categorySlug || pillar.category === categorySlug);
  const listArticles = showPillarTop ? articles.filter((a) => a.id !== pillar!.id) : articles;
  const sectionTopics = topicsForSection(section);
  const topTopics = categorySlug ? sectionTopics.filter((tp) => tp.category === categorySlug) : [];
  const topicCard = (tp: (typeof sectionTopics)[number]) => {
    const tc = topicCopy(tp.id, lang);
    return (
      <NavLink key={tp.id} href={topicToPath(tp.id)} style={vars} className="theme-card group block w-full text-left p-6 mt-4">
        <div className="flex items-center gap-2 text-sm tracking-[0.15em] uppercase" style={{ color: theme.accent }}>
          <Layers className="w-3.5 h-3.5" />{tc.subtitle}
        </div>
        <h2 className="mt-2 font-serif-display text-xl md:text-2xl text-white leading-snug">{tc.title}</h2>
        <p className="mt-2.5 text-base text-slate-400 leading-relaxed line-clamp-2">{tc.intro}</p>
        <div className="mt-4 flex items-center gap-2 text-base card-cta">
          {t.articlePage.readMore}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </NavLink>
    );
  };

  // List view（板块文章列表视图）
  return (
    <div className="relative min-h-screen pt-28 pb-24" style={{ background: theme.pageBg }}>
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10">
        <NavLink
          href="/"
          style={vars}
          className="inline-flex items-center gap-2 text-base text-slate-400 hover:text-[color:var(--accent)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.articlePage.backLabel}
        </NavLink>

        <img src={`/sections/${section}.webp`} alt="" className="mt-8 w-full aspect-[16/9] object-cover rounded-2xl border border-slate-800" loading="lazy" onError={(e)=>{(e.target as HTMLImageElement).style.display='none';}} />
        <div className="mt-8">
          <SectionHeader
            section={section}
            badge={sh?.badge ?? t.nav[section]}
            title={categorySlug ? catLabel(section, categorySlug, lang) : (sh?.title ?? t.nav[section])}
            subtitle={sh?.subtitle}
          />
        </div>

        {/* 板块正文导语：把本栏目覆盖的具体问题写清楚，解决列表页正文过薄 */}
        {intro && (
          <section className="mt-8">
            <p className="text-slate-300 leading-[1.9] text-[17px]">{intro}</p>
          </section>
        )}

        {/* 支柱文整幅大卡：紧贴板块说明下方，一级板块页唯一突出项；二级分类页仅在支柱文属该分类时置顶 */}
        {showPillarTop && pillar && (
          <NavLink href={articleToPath(section, pillar.slug || pillar.id)} style={vars} className="theme-card group block w-full text-left p-7 mt-8 border-gold-500/50">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-semibold bg-gold-500 text-navy-950">
              {lang === 'zh' ? '板块支柱文 · 先读这篇' : 'Pillar · Read First'}
            </span>
            <h2 className="mt-4 font-serif-display text-2xl md:text-3xl text-white leading-snug">{pillar.title}</h2>
            <div className="mt-2 text-base card-sub opacity-80">{pillar.subtitle}</div>
            {pillar.summary && <p className="mt-3 text-base text-slate-300 leading-relaxed">{pillar.summary}</p>}
            <div className="mt-5 flex items-center gap-2 text-base card-cta">
              {t.articlePage.readMore}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </NavLink>
        )}

        {/* 二级分类页：该分类对应专题卡置顶 */}
        {topTopics.length > 0 && <div className="mt-4">{topTopics.map(topicCard)}</div>}

        <nav className="mt-8 flex flex-wrap gap-2" aria-label="categories">
          <NavLink href={viewToPath(section)} className={`px-3 py-1.5 rounded-full text-base border ${!categorySlug ? 'border-gold-500 text-gold-300' : 'border-slate-700 text-slate-400'}`}>{lang === 'zh' ? '全部' : 'All'}</NavLink>
          {SECTION_CATEGORIES[section].flatMap((c) => {
            const link = (
              <NavLink key={c.slug} href={`/${section}/${c.slug}`} className={`px-3 py-1.5 rounded-full text-base border ${categorySlug === c.slug ? 'border-gold-500 text-gold-300' : 'border-slate-700 text-slate-400'}`}>{lang === 'zh' ? c.zh : c.en}</NavLink>
            );
            // 方舟视点标签与导航二级一致：世界格局/汇率货币/系列专题/他山之石
            return section === 'viewpoint' && c.slug === 'currencies'
              ? [link, <NavLink key="__topics__" href="/topics" className="px-3 py-1.5 rounded-full text-base border border-slate-700 text-slate-400">{lang === 'zh' ? '系列专题' : 'Series'}</NavLink>]
              : [link];
          })}
        </nav>
        {articles.length === 0 && (
          <div className="theme-card mt-10 p-8 text-center">
            <p className="font-serif-display text-2xl text-white">{lang === 'zh' ? '本栏目内容筹备中' : 'Content in preparation'}</p>
            <p className="mt-3 text-base text-slate-400 leading-[1.85]">{lang === 'zh' ? '这一类内容正在撰写，先读本板块支柱文建立整体框架，新文上线后会归入这里。' : 'Articles for this category are being written. Start with the section pillar for the overall framework.'}</p>
            {pillar && <NavLink href={articleToPath(section, pillar.slug || pillar.id)} style={vars} className="mt-5 inline-flex items-center gap-2 text-base card-cta">{lang === 'zh' ? '先读板块支柱文' : 'Read the section pillar'}<ArrowRight className="w-4 h-4" /></NavLink>}
          </div>
        )}

        <div className="mt-10 space-y-4">
          {listArticles.map((article) => {
            const cat = article.category ? { borderSoft: 'rgba(245,197,24,0.35)', border: '#F5C518', pillBg: 'rgba(245,197,24,0.08)', pillText: '#FDE68A' } : null;
            return (
              <NavLink
                key={article.id}
                href={articleToPath(section, article.slug || article.id)}
                style={{
                  ...vars,
                  // 分类卡片：四边描边采用该分类的语义色（淡化版），hover 时提亮到实色
                  ...(cat
                    ? {
                        ['--cat-border' as string]: cat.borderSoft,
                        ['--cat-hover' as string]: cat.border,
                      }
                    : null),
                }}
                className={`theme-card group block w-full text-left p-6 ${theme.frameClass}${cat ? ' cat-frame' : ''}`}
              >
                {article.pin && (article.order ?? 99) === 0 && (
                  <span className="inline-flex items-center gap-1.5 mb-3 mr-2 px-2.5 py-1 rounded-full text-sm font-semibold bg-gold-500 text-navy-950">
                    {lang === 'zh' ? '板块支柱文 · 先读这篇' : 'Pillar · Read First'}
                  </span>
                )}
                {cat && (
                  <span
                    className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-full text-sm font-medium border"
                    style={{ background: cat.pillBg, color: cat.pillText, borderColor: cat.border }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: cat.border }} />
                    {catLabel(section, article.category, lang)}
                  </span>
                )}
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{article.date}</span>
                </div>
                <h2 className="mt-3 font-serif-display text-xl md:text-2xl text-white leading-snug">
                  {article.title}
                </h2>
                <div className="mt-1.5 text-base card-sub opacity-80">{article.subtitle}</div>
                {article.summary && (
                  <p className="mt-2.5 text-base text-slate-400 leading-relaxed">{article.summary}</p>
                )}
                <div className="mt-4 flex items-center gap-2 text-base card-cta">
                  {t.articlePage.readMore}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </NavLink>
            );
          })}
        </div>


        {/* 一级板块页专题区：移到文章列表之后，按二级分类分组标注 */}
        {!categorySlug && sectionTopics.length > 0 && (
          <section className="mt-14">
            <h2 className="font-serif-display text-xl text-gold-200">{lang === 'zh' ? '系列专题' : 'Topic Series'}</h2>
            {SECTION_CATEGORIES[section].map((c) => {
              const group = sectionTopics.filter((tp) => tp.category === c.slug);
              if (!group.length) return null;
              return (
                <div key={c.slug} className="mt-6">
                  <div className="text-sm tracking-[0.15em] uppercase text-slate-500">{lang === 'zh' ? c.zh : c.en}</div>
                  {group.map(topicCard)}
                </div>
              );
            })}
            {sectionTopics.filter((tp) => tp.category === '__topics__').length > 0 && (
              <div className="mt-6">
                <div className="text-sm tracking-[0.15em] uppercase text-slate-500">{lang === 'zh' ? '系列专题' : 'Series'}</div>
                {sectionTopics.filter((tp) => tp.category === '__topics__').map(topicCard)}
              </div>
            )}
          </section>
        )}

        <FunnelCTA t={t} onConsult={onConsult} />
      </div>
    </div>
  );
}

/** 返回归属某板块的主题聚合页（topic hub）列表。 */
function topicsForSection(section: SectionId) {
  return TOPIC_PAGES.filter((tp) => tp.section === section);
}


