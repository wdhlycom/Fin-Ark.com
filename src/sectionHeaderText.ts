import type { SectionId } from './i18n';

export type SectionHeaderSpec = {
  /** 级别1：徽标胶囊（小号、克制的强调文字） */
  badge: string;
  /** 级别2：主 H1 标题 */
  title: string;
  /** 级别3：副标题 / 总括说明（一句式、面向客户、无内部术语） */
  subtitle: string;
};

// 四大主板块页头统一文案（中文）。
// 三级结构：徽标胶囊 → H1 主标题 → 副标题。已剔除内部草稿词：
// "板块文章 / 核心业务 / 重头戏 / 信任纽带 / 核心业务的衬托与辅助"。
// 非中文语言下由调用方回退到 i18n 数据，本表仅承载中文精确文案。
export const SECTION_HEADER: Record<string, SectionHeaderSpec> = {
  insurance: {
    badge: '离岸流动性 · 跨代传承',
    title: '全球保险',
    subtitle: '以低门槛、高确定的离岸保单垫，为家庭资产搭建全球多币种防线与流动性底座。',
  },
  viewpoint: { badge: '格局 · 周期 · 货币', title: '方舟视点', subtitle: '先看清世界格局、汇率与周期，再决定资产放在哪里。' },
  allocation: { badge: '理念 · 黄金 · 传承', title: '资产配置', subtitle: '配置理念、黄金资产、信托传承与家族办公室，搭结构而不是追热点。' },
  property: { badge: '香港 · 新加坡', title: '海外房产', subtitle: '海外房产的持有成本、税费与退出路径，以及与保单的分工。' },
  capital: { badge: '港股 · 美股 · 全球股权', title: '资本市场', subtitle: '香港、美国与全球股权市场，及新型资产的风险边界。' },
  account: { badge: '开户 · 维护 · 税务', title: '账户流程', subtitle: '银行开户、账户维护与 CRS 税务自查，按流程一步步来。' },
  assetmap: {
    badge: '全景矩阵 · 架构映射',
    title: '资产地图',
    subtitle: '信托、黄金与新型资产，与香港保险这一普适性资产垫动静相济，共同构成完整的跨主权财富防御架构。',
  },
};

export const getSectionHeader = (section: SectionId | string): SectionHeaderSpec | undefined =>
  SECTION_HEADER[section];
