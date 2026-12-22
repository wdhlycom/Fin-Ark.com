import type { Lang, SectionId } from '../i18n';

/**
 * 板块页导语（正文，非页头副标题）。
 *
 * 背景：板块列表页此前只有「徽标 + 标题 + 一句副标题 + 卡片列表」，正文过薄，
 * 搜索引擎抓不到足够的主题信息，长尾板块词排名长期靠后（GSC 里 /en/s/trust 平均 49 位）。
 * 这里给每个板块补一段 150–200 字的实质说明，各语言各自撰写（不机翻、不共用中文），
 * 随静态 HTML 一起预渲染，让读者和爬虫都能看到这个板块到底覆盖哪些问题。
 */
export const SECTION_INTROS: Record<Lang, Partial<Record<SectionId, string>>> = {
  zh: {
    insurance:
      '保险是金融方舟的业务重点，主业是香港、新加坡储蓄型保险：香港是内地资金出海的第一站，新加坡是长期目的地，美国保险可作延伸。除港、新、美外，其他地区目前不提供当地保险交易服务，相关内容只作认知教育。先看支柱文《全球保险地图》，再看香港、新加坡基础概述与主流产品，最后用免费保单体检分析保单。',
    allocation:
      '资产配置的顺序比产品重要：先搭保守底仓，再谈进攻。港新保险与信托是基础配置，黄金是兜底认知，房产与资本市场是价格合适时才加的进攻层。本板块服务中产以上、千万级家庭，先讲配置理念，再进入黄金与信托传承——理念立不住，后面的工具都用错。',
    property:
      '房产是金融方舟的业务重点之一，但顺序在保险底仓之后。业务范围只收在香港、新加坡、美国三地：港新房产可落地陪同，美国房产可作延伸；其他地区目前不提供当地房产交易服务，全球概况类内容只帮读者建立整体认知。持有成本、税费与流动性代价先算清，价格合适时入手，不承诺升值。',
    capital:
      '资本市场是方舟的进攻层：港股、美股、全球股权与新型资产分工不同，波动也不同。进攻层的前提是底仓已稳、仓位有纪律。本板块讲清每一层适合谁、风险在哪，以及它和保险底仓怎么配合。',
    viewpoint:
      '产品会过时，格局判断决定产品该不该买。本板块先看世界格局、汇率货币与系列专题，再落回一个家庭问题：资产有多少绑在单一市场、单一货币上。观点文负责把问题看清，每篇最后都落到一个可执行动作，而不是停在热闹。',
    account:
      '账户是跨境配置的地基：没有合规、可持续维护的账户，保险、房产与证券都落不了地。本板块按银行开户、账户维护、税务自查展开，讲清开户逻辑、防关户要点与CRS申报边界，不教绕规则。',
  },
  en: {
    insurance:
      'Insurance is Fin-Ark’s business focus, and the core is Hong Kong and Singapore savings insurance: Hong Kong is the first stop for mainland capital going overseas, Singapore the long-term destination, and US insurance an extension. Beyond Hong Kong, Singapore and the US, we do not currently offer local insurance transactions—content on other regions is education only. Start with the global insurance map, then HK/SG basics and flagship products, and use the free policy check to analyse guaranteed values, break-even year and surrender loss.',
    allocation:
      'Order matters more than products: build the conservative base first, then talk about offence. HK/SG insurance and trusts form the foundation, gold is backstop education, property and capital markets are added only at the right price. Written for middle-class-and-above, tens-of-millions families: principles first, then gold and trust succession.',
    property:
      'Property is one of Fin-Ark’s business focuses, but it comes after the insurance base. Scope stays within Hong Kong, Singapore and the US: HK/SG property can be done with accompaniment, US property is an extension, and we do not currently offer local property transactions elsewhere—global overviews are for overall understanding only. Count holding costs, taxes and illiquidity first; buy at the right price; appreciation is never promised.',
    capital:
      'Capital markets are the offensive layer: Hong Kong stocks, US stocks, global equities and emerging assets each play a different role with different volatility. Offence only works once the base is stable and position sizing is disciplined.',
    viewpoint:
      'Products expire; judgement about the world order decides whether a product should be bought at all. This section looks at geopolitics, currencies and our series first, then returns to one household question: how much of the balance sheet is tied to a single market and currency.',
    account:
      'Accounts are the foundation of cross-border allocation: without a compliant, maintainable account, insurance, property and securities cannot land. Bank account opening, account care and CRS tax self-checks, with clear compliance boundaries.',
  },
  es: {
    insurance:
      'El seguro de ahorro de Hong Kong no trata principalmente de la rentabilidad anunciada, sino de trasladar una parte del patrimonio familiar a un instrumento de flujo de caja a largo plazo, fuera de una sola jurisdicción y de una sola moneda. Esta sección se organiza en cinco niveles: quién puede contratar, con quién se contrata, qué contiene la póliza, cómo encaja en una asignación y cómo se liquida en la práctica. Separamos el valor en efectivo garantizado de los dividendos no garantizados, explicamos el cálculo de las tasas de cumplimiento y de la TIR, y tratamos la financiación de primas, la división de pólizas y la sucesión transfronteriza. Los criterios siguen las normas públicas de la Autoridad de Seguros de Hong Kong, sin nombrar compañías ni ofrecer productos.',
    allocation:
      'Un fideicomiso familiar, un fideicomiso de seguro y un testamento resuelven partes distintas de la misma pregunta: quién posee los bienes, quién se beneficia, cuándo los recibe y bajo qué condiciones. Esta sección compara umbrales de constitución, costes anuales y aplicabilidad real, y se detiene en las alternativas viables para patrimonios que no alcanzan el mínimo habitual. También expone las diferencias entre Hong Kong y Singapur en domicilio, fiscalidad y obligaciones de cumplimiento. No recomendamos proveedores concretos; el análisis se apoya en material público de la Autoridad Monetaria de Hong Kong.',
    property:
      'El valor del oro físico no está en la subida de precio, sino en que no depende de que un emisor cumpla su promesa. Esta sección aborda cuánto oro conviene mantener como reserva final, en qué se diferencian el oro papel y los lingotes asignados cuando los mercados se bloquean, y qué costes y riesgos tienen las cajas de seguridad bancarias de Hong Kong, las bóvedas de puerto franco de Singapur y la custodia doméstica. También examina el oro tokenizado y la pregunta decisiva: el titular posee un lingote o un crédito contra el emisor.',
    capital:
      'Web3, Bitcoin y las monedas digitales de los bancos centrales suelen presentarse como una sola cosa, pero descansan sobre tres modelos de confianza distintos: registro descentralizado, escasez sin emisor y dinero digital soberano. Esta sección los sitúa en un mismo sistema de coordenadas, describe sus usos, su custodia y sus límites normativos, y explica por qué encajan en una pequeña asignación satélite y no en la base del patrimonio familiar.',
    viewpoint:
      'Los datos macroeconómicos, las decisiones de tipos y los rumores regulatorios solo importan en la medida en que responden a una pregunta doméstica: cuánto del patrimonio familiar está atado a un único mercado y a una única moneda. Esta sección recoge observaciones estructuradas sobre tipos de depósito, divisas, fiscalidad inmobiliaria y el mercado asegurador de Hong Kong, y separa el ruido de las señales que realmente cambiarían una asignación. Son notas fechadas y actualizadas, no asesoramiento de inversión.',
    account:
      'El patrimonio rara vez desaparece en una sola caída. Con más frecuencia se erosiona porque una estructura única quedó sin cobertura durante años. En cuatro partes -mentalidad, offshore y Hong Kong, casos de figuras conocidas, y herramientas y arquitectura- esta serie usa personas concretas y hechos reales para explicar qué significa un activo de bajo acoplamiento y hasta dónde puede llegar una familia corriente.',
  },
  ar: {
    insurance:
      'لا يدور تأمين الادخار في هونغ كونغ أساساً حول العائد المعلن، بل حول نقل جزء من أصول الأسرة إلى وعاء تدفق نقدي طويل الأجل يقع خارج نطاق دولة واحدة وعملة واحدة. ينظّم هذا القسم المادة على خمس طبقات: من يحق له الشراء، ومن تتعامل معه فعلياً، وماذا يتضمن العقد، وكيف ينسجم مع التوزيع، وكيف تتم التسوية عملياً. نفصل بين القيمة النقدية المضمونة والأرباح غير المضمونة، ونشرح حساب نسب تحقيق الأرباح ومعدل العائد الداخلي، ثم نتناول تمويل الأقساط وتجزئة الوثيقة والتوارث عبر الحدود. تستند الأحكام إلى القواعد المنشورة لهيئة التأمين في هونغ كونغ، دون ذكر شركات بعينها أو تقديم عروض منتجات.',
    allocation:
      'يجيب الصندوق الائتماني العائلي، والصندوق القائم على وثيقة تأمين، والوصية، كل منها عن جزء مختلف من السؤال نفسه: من يملك الأصول، ومن يستفيد، ومتى يتسلمها، وبأي شروط. يقارن هذا القسم حدود التأسيس والتكاليف السنوية وقابلية التنفيذ الفعلية، ثم يتوقف عند البدائل المتاحة للأسر التي لا تبلغ الحد الأدنى المعتاد. كما يوضح الفروق بين هونغ كونغ وسنغافورة في موطن الصندوق والمعاملة الضريبية ومتطلبات الامتثال. لا نوصي بمزوّدين محددين، ونستند في التحليل إلى مواد منشورة لسلطة النقد في هونغ كونغ.',
    property:
      'قيمة الذهب المادي ليست في ارتفاع السعر، بل في أنه لا يعتمد على وفاء أي جهة مصدِرة بوعدها. يتناول هذا القسم كمّية الذهب المناسبة كاحتياط أخير، والفرق بين الذهب الورقي والسبائك المخصّصة عندما تتعطل الأسواق، وما تكلّفه وما ينطوي عليه من مخاطر كل من صناديق الأمانات البنكية في هونغ كونغ وخزائن الميناء الحر في سنغافورة والحفظ المنزلي. ويفحص كذلك الذهب المرمّز والسؤال الحاسم: هل يملك الحائز سبيكة أم مجرد مطالبة تجاه المُصدر؟',
    capital:
      'كثيراً ما يُتعامل مع ويب 3 وبيتكوين والعملات الرقمية للبنوك المركزية بوصفها شيئاً واحداً، بينما تقوم على ثلاثة نماذج مختلفة للثقة: سجل لامركزي، وندرة بلا جهة مصدِرة، ونقد رقمي سيادي. يضع هذا القسم الثلاثة في نظام إحداثيات واحد، ويبيّن حالات الاستخدام وترتيبات الحفظ والحدود التنظيمية لكل منها، ويشرح لماذا تصلح لتخصيص هامشي صغير لا لقاعدة أصول الأسرة.',
    viewpoint:
      'لا تكتسب البيانات الكلية وقرارات الفائدة والشائعات التنظيمية أهميتها إلا بقدر ما تجيب عن سؤال منزلي واحد: كم من أصول الأسرة مرتبط بسوق واحدة وعملة واحدة. يسجّل هذا القسم ملاحظات منظّمة عن أسعار الفائدة على الودائع وأسعار الصرف والضرائب العقارية وسوق التأمين في هونغ كونغ، ويفصل بين الضجيج والإشارات التي قد تغيّر التوزيع فعلاً. هذه ملاحظات مؤرخة تُحدَّث دورياً، وليست نصيحة استثمارية.',
    account:
      'نادراً ما يختفي الثروة في انهيار واحد؛ بل تتآكل في الغالب لأن بنية واحدة بقيت بلا تحوّط لسنوات. عبر أربعة أجزاء -الوعي المالي، والأوفشور وهونغ كونغ، وحالات شخصيات معروفة، والأدوات والهيكل- تستخدم هذه السلسلة أشخاصاً بعينهم وأحداثاً واقعية لتفكيك معنى الأصول منخفضة الارتباط، وإلى أي مدى يمكن لأسرة عادية أن تطبّق الفكرة.',
  },
};

/** 取某语言某板块的导语；缺文案时返回 undefined，调用方跳过渲染。 */
export function sectionIntro(lang: Lang, section: SectionId): string | undefined {
  return SECTION_INTROS[lang][section];
}
