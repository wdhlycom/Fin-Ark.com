import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useLang } from '../LangContext';
import { type SectionId } from '../i18n';
import { viewToPath, type View } from '../nav';
import NavLink from './NavLink';
import LanguageSwitcher from './LanguageSwitcher';

type NavChild = { label: string; href: string };
type NavItem = { id: View; label: string; href: string; children: NavChild[] };

export default function Header({
  onNavigate,
  onConsult,
}: {
  onNavigate: (v: View) => void;
  onConsult: () => void;
}) {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const NAV: NavItem[] = [
    { id: 'arkPilot', label: '方舟视点', href: '/arkPilot', children: [
      { label: '世界格局', href: '/arkPilot' }, { label: '汇率货币', href: '/guardian' },
      { label: '周期风险', href: '/guardian' }, { label: '名人案例', href: '/arkPilot' } ] },
    { id: 'assetmap', label: '资产配置', href: '/assetmap', children: [
      { label: '配置理念', href: '/assetmap' }, { label: '黄金资产', href: '/s/gold' },
      { label: '信托传承', href: '/trust-succession' }, { label: '家族办公室', href: '/s/trust' } ] },
    { id: 'insurance', label: '全球保险', href: '/insurance', children: [
      { label: '香港保险', href: '/insurance' }, { label: '新加坡保险', href: '/a/insurance/sg-insurance-overview' },
      { label: '美国保险', href: '/a/insurance/us-iul-inheritance' }, { label: '港新对比', href: '/a/insurance/sg-us-hk-insurance-compare' } ] },
    { id: 'topics', label: '海外房产', href: '/topics', children: [
      { label: '香港房产', href: '/topics' }, { label: '新加坡房产', href: '/topics' },
      { label: '房保对比', href: '/a/insurance/hk-property-to-insurance' } ] },
    { id: 'topics', label: '资本市场', href: '/us-stock', children: [
      { label: '香港股市', href: '/arkPilot' }, { label: '美国股市', href: '/us-stock' },
      { label: '全球股权', href: '/arkPilot' }, { label: '新型资产', href: '/s/emerging' } ] },
    { id: 'guardian', label: '账户流程', href: '/a/guardian/hongkong-bank-account-pass', children: [
      { label: '银行开户', href: '/a/guardian/hongkong-bank-account-pass' },
      { label: '账户维护', href: '/a/guardian/offshore-account-lifecycle' },
      { label: '税务自查', href: '/a/insurance/hk-crs-tax' } ] },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-950/85 backdrop-blur-xl border-b border-slate-800/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <NavLink href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gold-500/30 blur-md group-hover:bg-gold-500/50 transition-all" />
              <img src="/logo.png" alt="Finark" width={28} height={28} className="relative w-7 h-7 object-contain" />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="text-lg font-semibold tracking-[0.2em] text-white">
                {t.brand.name}
              </span>
              <span className="text-[10px] tracking-[0.3em] text-slate-400 mt-0.5">
                {t.brand.tagline}
              </span>
            </div>
          </NavLink>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <div key={item.label} className="relative group">
                <NavLink href={item.href} className="px-3.5 py-2 text-sm text-slate-300 hover:text-gold-300 transition-colors relative inline-flex items-center gap-1">
                  {item.label}<ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </NavLink>
                <div className="absolute left-0 top-full pt-2 hidden group-hover:block">
                  <div className="min-w-[150px] rounded-xl border border-slate-800 bg-navy-950/95 backdrop-blur-xl p-2 shadow-2xl">
                    {item.children.map((c) => (
                      <NavLink key={c.label} href={c.href} className="block px-3 py-2 text-sm text-slate-300 hover:text-gold-300 hover:bg-navy-800/60 rounded-lg">{c.label}</NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={onConsult}
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 text-sm font-semibold hover:shadow-gold-glow transition-all"
            >
              {t.nav.consult}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 text-slate-200"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden pb-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-left text-sm text-slate-300 hover:text-gold-300 hover:bg-navy-800/50 rounded-lg transition-colors"
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                onClick={() => {
                  onConsult();
                  setMobileOpen(false);
                }}
                className="mt-2 px-4 py-3 rounded-lg bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 text-sm font-semibold"
              >
                {t.nav.consult}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
