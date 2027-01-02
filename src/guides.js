import { escHtml } from './security.js';

export const NOWPAYMENTS_AFFILIATE_URL = 'https://account.nowpayments.io/create-account?link_id=2969166355';
export const SIDESHIFT_AFFILIATE_URL = 'https://sideshift.ai/a/pAkgyUNP55';
export const PROMOTEDBY_AFFILIATE_URL = 'https://promotedby.ai/?ref=agent_g161gaq2ozryrl8o';
export const SELLAPP_PARTNER_URL = 'https://museviralstudio.sell.app';

export function renderSitewideAdSlot(lang = 'en') {
  const isZh = lang === 'zh';
  const isEs = lang === 'es';
  const isPt = lang === 'pt';
  const ariaLabel = isZh ? '贊助與合作夥伴專屬廣告位' : isEs ? 'Espacio Dedicado de Socios y Patrocinadores' : isPt ? 'Espaço Dedicado de Parceiros e Patrocinadores' : 'Dedicated Partner & Sponsor Slot';
  const kicker = isZh ? '合作夥伴與工具推薦 · 專屬廣告格' : isEs ? 'SOCIO DESTACADO · ESPACIO DEDICADO' : isPt ? 'PARCEIRO EM DESTAQUE · ESPAÇO DEDICADO' : 'PARTNER SPOTLIGHT · DEDICATED AD SLOT';
  const headline = isZh
    ? '跨境數位商品／接案收加密貨幣：NOWPayments（300+ 幣種 · 適用非受限地區）'
    : isEs
      ? 'Cobra 300+ Criptos en Latinoamérica (USDT, BTC, ETH): NOWPayments'
      : isPt
        ? 'Receba 300+ Criptos no Brasil e Exterior (USDT, BTC, ETH): NOWPayments'
        : 'Accept 300+ Cryptos for APAC, Canada, Australia & LATAM Creators: NOWPayments';
  const bodyCopy = isZh
    ? '免費註冊，免寫程式建立付款連結、發票、訂閱與 API，提領至個人錢包；官方標準費率單幣 1%、多幣轉換 1.5% 起（另計網路費）。依 2026/12/08 條款 v1.7 §15.1 不向美／英／歐／阿聯酋／俄羅斯居民或公民提供服務，不承諾免實名。'
    : isEs
      ? 'Registro gratis, enlaces de pago sin código, facturas, suscripciones y API con retiro a tu propia wallet. Tarifas estándar: 1% misma moneda / 1.5%+ conversión (+ comisiones de red). Según TdS v1.7 §15.1 (08/12/2026), no disponible para residentes o ciudadanos de EE. UU., Reino Unido, UE, EAU ni Rusia.'
      : isPt
        ? 'Cadastro gratuito, links de pagamento sem código, faturas, assinaturas e API com saque para sua própria carteira. Taxas padrão: 1% mesma moeda / 1,5%+ conversão (+ taxas de rede). Conforme TdS v1.7 §15.1 (08/12/2026), indisponível para residentes ou cidadãos de EUA, Reino Unido, UE, EAU ou Rússia.'
        : 'Free signup for eligible APAC, Canada, Australia & LATAM builders: no-code payment links, invoices, subscriptions & REST API withdrawing to your own wallet. Standard fees: 1% single-coin / 1.5%+ multi-coin (+ network fees). Per Dec 8, 2026 ToS v1.7 §15.1, not available to US, UK, EU, UAE, or Russia residents/citizens.';
  const ctaText = isZh ? '了解 NOWPayments（聯盟連結）↗' : isEs ? 'Explorar NOWPayments (Enlace de Afiliado) ↗' : isPt ? 'Conhecer NOWPayments (Link de Afiliado) ↗' : 'Explore NOWPayments (Affiliate) ↗';
  const guideHref = isEs ? '/es/accept-crypto' : isPt ? '/pt/accept-crypto' : `/guides/accept-crypto-cross-border-creators${isZh ? '?lang=zh' : ''}`;
  const guideText = isZh ? '完整費用與收款指南 →' : isEs ? 'Guía Completa para LATAM →' : isPt ? 'Guia Completo para o Brasil →' : 'Read Full Comparison Guide →';
  const disclosure = isZh
    ? '揭露：此為聯盟連結，透過此連結註冊並產生實際商家手續費時，我可能從平台利潤獲得佣金，不影響你的費用。'
    : isEs
      ? 'Divulgación: Enlace de afiliado — si te registras y procesas cobros reales como comercio, puedo recibir una comisión de las ganancias de tarifa de la plataforma sin costo adicional para ti.'
      : isPt
        ? 'Divulgação: Link de afiliado — se você se cadastrar e processar pagamentos reais como comerciante, posso receber uma comissão sobre o lucro de taxas da plataforma sem custo extra para você.'
        : 'Disclosure: Affiliate link — if you register and process real merchant volume, I may earn a commission from NOWPayments fee profit at no extra cost to you.';
  const spKicker = isZh ? '專屬全站贊助與廣告格（獨立招商中）' : isEs ? 'ESPACIO PATROCINADO EXCLUSIVO DEL SITIO' : isPt ? 'ESPAÇO PATROCINADO EXCLUSIVO DO SITE' : 'DEDICATED SITEWIDE SPONSOR & AD SLOT';
  const spTitle = isZh ? '想讓全球 AI 開發者與加密用戶在每一頁看到你的產品？' : isEs ? 'Muestra tu herramienta Web3 / IA en cada página de AIMiracle' : isPt ? 'Exiba sua ferramenta Web3 / IA em todas as páginas da AIMiracle' : 'Put your Web3 / AI tool on every AIMiracle page & guide';
  const spDesc = isZh ? '獨立專屬版位（不與其他網站混用廣告碼），支援 Base USDC 直接贊助或加密聯盟合作。' : isEs ? 'Espacio exclusivo por dominio (sin códigos compartidos entre sitios). Patrocinio directo en Base USDC o alianzas cripto.' : isPt ? 'Espaço exclusivo por domínio (sem códigos compartilhados entre sites). Patrocínio direto em Base USDC ou parcerias cripto.' : 'Dedicated per-site sponsor slot (never cross-domain shared). Direct Base USDC sponsorship or verified crypto affiliate partnerships.';
  const spBtn = isZh ? '預約贊助版位 ($19 Base USDC) ↗' : isEs ? 'Reservar Espacio ($19 Base USDC) ↗' : isPt ? 'Reservar Espaço ($19 Base USDC) ↗' : 'Book Sponsor Slot ($19 Base USDC) ↗';
  const ssBtn = isZh ? 'SideShift 跨鏈兌換（聯盟）↗' : isEs ? 'Intercambio SideShift (Afiliado) ↗' : isPt ? 'Troca SideShift (Afiliado) ↗' : 'SideShift Swap (Affiliate) ↗';
  return `
  <section class="sitewide-ad-slot" aria-label="${ariaLabel}" style="max-width:1160px;margin:28px auto 0;padding:0 20px;">
    <div style="background:linear-gradient(135deg,#111115,#16161c);border:1px solid rgba(212,175,106,.34);border-radius:16px;padding:18px 20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px;align-items:center;">
      <div>
        <div style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:#D4AF6A;font-weight:700;margin-bottom:6px;">
          ${kicker}
        </div>
        <div style="font-weight:700;font-size:0.98rem;color:#F5F1E8;margin-bottom:5px;line-height:1.35;">
          ${headline}
        </div>
        <p style="margin:0 0 10px;font-size:0.82rem;color:#9B9890;line-height:1.55;">
          ${bodyCopy}
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <a href="${NOWPAYMENTS_AFFILIATE_URL}" target="_blank" rel="noopener noreferrer sponsored" style="display:inline-flex;align-items:center;padding:7px 13px;border-radius:8px;background:#D4AF6A;color:#09090B;font-size:0.8rem;font-weight:800;text-decoration:none;">
            ${ctaText}
          </a>
          <a href="${guideHref}" style="font-size:0.8rem;color:#D4AF6A;font-weight:600;">
            ${guideText}
          </a>
        </div>
        <div style="margin-top:7px;font-size:0.72rem;color:#7D7A72;line-height:1.45;">
          ${disclosure}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:8px;background:#09090B;border:1px solid rgba(245,241,232,.11);border-radius:12px;padding:15px 17px;min-height:112px;">
        <div style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:0.68rem;color:#D4AF6A;letter-spacing:0.08em;text-transform:uppercase;font-weight:700;">${spKicker}</div>
        <div style="font-size:0.88rem;font-weight:700;color:#F5F1E8;">${spTitle}</div>
        <div style="font-size:0.78rem;color:#9B9890;line-height:1.5;">${spDesc}</div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:2px;">
          <a href="https://coinetnet.lushha21.workers.dev/?sponsor=1" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:8px;background:rgba(212,175,106,.14);border:1px solid rgba(212,175,106,.45);color:#D4AF6A;font-size:0.78rem;font-weight:700;text-decoration:none;">${spBtn}</a>
          <a href="${SIDESHIFT_AFFILIATE_URL}" target="_blank" rel="noopener noreferrer sponsored" style="font-size:0.78rem;color:#7DD3C8;font-weight:600;">${ssBtn}</a>
          <a href="${PROMOTEDBY_AFFILIATE_URL}" target="_blank" rel="noopener noreferrer sponsored" style="font-size:0.76rem;color:#A7F3D0;font-weight:600;">${isZh ? 'PromotedBy AI 推廣 (聯盟) ↗' : 'PromotedBy AI (Affiliate) ↗'}</a>
          <a href="${SELLAPP_PARTNER_URL}" target="_blank" rel="noopener noreferrer sponsored" style="font-size:0.76rem;color:#C4B5FD;font-weight:600;">${isZh ? 'Muse 數位商店 (合作) ↗' : 'Muse AI Store (Partner) ↗'}</a>
        </div>
      </div>
    </div>
  </section>`;
}

export const GUIDES = [
  {
    slug: 'accept-crypto-cross-border-creators',
    updatedAt: '2026-12-28',
    category: 'payments',
    en: {
      title: 'How APAC, Canada, Australia & LATAM Creators Accept Crypto (USDT, BTC, ETH) Without a Card Merchant Account',
      desc: 'Honest 2027 guide for eligible non-US/UK/EU/UAE/RU creators comparing 0%-fee P2P Base/Solana USDC micro-grants on AIMiracle vs NOWPayments (300+ coins, 1% single-coin / 1.5%+ multi-coin + network fees per Dec 8, 2026 ToS v1.7 §15.1).',
      badge: 'APAC · CA · AU · LATAM PAYMENTS GUIDE · 2027',
      summary: 'Choosing between a 0%-fee direct P2P wallet (like AIMiracle) and a 300+ coin crypto payment gateway (NOWPayments) for eligible creators outside US/UK/EU/UAE/RU.',
      sections: [
        {
          heading: '1. Direct P2P USDC vs. Multi-Coin Payment Gateway',
          paragraphs: [
            'If you run a transparent open-source wish or micro-grant campaign where donors already hold Base USDC, Solana USDC, or Stellar XLM, direct P2P checkouts like AIMiracle charge 0% platform cut and verify receipts straight against mainnet RPC.',
            'However, once you sell digital downloads, game assets, SaaS tools, freelance invoices, or recurring subscriptions across Asia-Pacific (Taiwan, Singapore, Malaysia, Philippines, India), Canada, Australia, or Latin America to buyers paying in multi-chain USDT, BTC, or ETH, reconciling raw wallet addresses by hand quickly breaks down.'
          ]
        },
        {
          heading: '2. NOWPayments Overview (Verified Official Pricing & Regional Terms)',
          paragraphs: [
            'NOWPayments is a crypto payment gateway offering free registration, no-code Payment Links, shareable Invoices, recurring Subscriptions, and a full REST API supporting 300+ cryptocurrencies with payouts to your own wallet.',
            'Official Standard Pricing: 1% for single-currency (same-coin) payments and 1.5%+ for multi-currency conversion, plus applicable blockchain network fees. No credit-card merchant account is required.',
            'Regional Eligibility (Dec 8, 2026 ToS v1.7 §15.1): NOWPayments does NOT provide services to residents or citizens of the United States, United Kingdom, European Union, United Arab Emirates, or Russia (or other restricted jurisdictions). Always verify eligibility and compliance requirements directly in NOWPayments official Terms before registering — we never promise "no-KYC" onboarding or guaranteed income.'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: 'Create Free NOWPayments Account (Affiliate Link) ↗',
          disclosure: 'Disclosure: This is an affiliate link. If you sign up and process actual merchant transactions through it, I may earn a commission from NOWPayments fee profit (signups alone do not generate commissions) at no extra cost to you. AIMiracle is independent and not an official NOWPayments site.'
        },
        {
          heading: '3. Practical Architecture Checklist for Eligible Indie Creators',
          paragraphs: [
            'Use AIMiracle (0% cut) when raising transparent community micro-grants for open-source work, GPUs, or social good in Base/Solana USDC or Stellar XLM.',
            'Use a multi-coin gateway like NOWPayments (if you operate in an eligible APAC, Canada, Australia, or LATAM jurisdiction outside US/UK/EU/UAE/RU) when selling commercial digital products, recurring memberships, or multi-currency client invoices.'
          ]
        }
      ],
      faqs: [
        {
          q: 'What are NOWPayments standard fees?',
          a: 'Per NOWPayments official pricing, standard fees start at 1% for same-coin payments and 1.5%+ for multi-currency conversions, plus blockchain network fees.'
        },
        {
          q: 'Which countries are restricted under NOWPayments Terms of Service v1.7 §15.1?',
          a: 'Under the Dec 8, 2026 Terms of Service v1.7 §15.1, NOWPayments does not provide services to residents or citizens of the US, UK, EU, UAE, or Russia. Always verify eligibility in official Terms before onboarding.'
        }
      ]
    },
    es: {
      title: 'Cómo Cobrar en Criptomonedas (USDT, BTC, ETH) desde Latinoamérica sin Pasarela de Tarjeta (2027)',
      desc: 'Guía práctica para freelancers, creadores y desarrolladores en Latinoamérica (México, Argentina, Colombia, Chile, Perú) comparando cobros P2P con 0% comisión en AIMiracle vs NOWPayments (300+ criptos, 1% / 1.5%+ más red; TdS v1.7 §15.1).',
      badge: 'GUÍA LATAM · COBROS CRIPTO SIN FRONTERAS · 2027',
      summary: 'Cuándo usar cobros directos P2P sin comisión (AIMiracle) y cuándo elegir una pasarela multicripto como NOWPayments para vender productos digitales, SaaS o servicios freelance desde Latinoamérica.',
      sections: [
        {
          heading: '1. Wallet Directa P2P (0% Comisión) vs. Pasarela Multicripto',
          paragraphs: [
            'Para micro-subvenciones de código abierto, hardware de IA o proyectos comunitarios donde tus patrocinadores ya usan Base USDC, Solana USDC o Stellar XLM, AIMiracle ofrece verificación directa on-chain con 0% de comisión y sin custodia.',
            'Pero cuando vendes plantillas digitales, licencias de software, assets de videojuegos, suscripciones o servicios freelance internacionales a clientes que prefieren pagar en USDT (varias redes), BTC o ETH, conciliar pagos a mano se vuelve lento y propenso a errores.'
          ]
        },
        {
          heading: '2. NOWPayments: Tarifas Oficiales y Elegibilidad Regional (Verificado)',
          paragraphs: [
            'NOWPayments ofrece registro gratuito, enlaces de pago (Payment Links) sin programar, facturas para clientes (Invoices), suscripciones recurrentes y API REST con soporte para más de 300 criptomonedas y retiros hacia tu propia wallet.',
            'Tarifas estándar oficiales: 1% en pagos de la misma moneda (single-currency) y desde 1.5% en pagos con conversión entre monedas (multi-currency), más las comisiones de red blockchain correspondientes. No exige cuenta mercantil de tarjeta.',
            'Restricciones regionales (Términos de Servicio v1.7 §15.1 del 8 de dic. de 2026): NOWPayments NO presta servicios a residentes ni ciudadanos de Estados Unidos, Reino Unido, Unión Europea, Emiratos Árabes Unidos ni Rusia (ni otras jurisdicciones restringidas). Verifica siempre los términos vigentes aplicables a tu país antes de registrarte; nunca prometemos "sin KYC" ni ingresos garantizados.'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: 'Crear Cuenta Gratis en NOWPayments (Enlace de Afiliado) ↗',
          disclosure: 'Divulgación: Este es un enlace de afiliado. Si te registras y realizas cobros reales como comercio, puedo ganar una comisión sobre la ganancia de tarifa de NOWPayments (el simple registro no genera comisión), sin ningún costo extra para ti. AIMiracle es independiente y no es un sitio oficial de NOWPayments.'
        },
        {
          heading: '3. Estrategia Práctica para Creadores e Indie Devs en LATAM',
          paragraphs: [
            'Usa AIMiracle (0% comisión) para recibir apoyo transparente de la comunidad en USDC/XLM con insignias en vivo para tu repositorio de GitHub.',
            'Usa NOWPayments (si operas desde una jurisdicción elegible de Latinoamérica) para automatizar ventas comerciales, facturas en múltiples criptomonedas y cobros recurrentes.'
          ]
        }
      ],
      faqs: [
        {
          q: '¿Cuáles son las tarifas estándar de NOWPayments?',
          a: 'Según la tabla oficial vigente, la tarifa estándar es del 1% para pagos en la misma criptomoneda y desde 1.5% cuando hay conversión entre monedas, más las comisiones de red blockchain.'
        },
        {
          q: '¿Qué países están restringidos en NOWPayments según TdS v1.7 §15.1?',
          a: 'Conforme a los Términos de Servicio v1.7 §15.1 (08/12/2026), no se prestan servicios a residentes o ciudadanos de EE. UU., Reino Unido, Unión Europea, Emiratos Árabes Unidos ni Rusia. Consulta siempre la elegibilidad de tu país en los términos oficiales.'
        }
      ]
    },
    pt: {
      title: 'Como Receber Pagamentos em Criptomoedas (USDT, BTC, ETH) no Brasil e Exterior sem Maquininha (2027)',
      desc: 'Guia transparente para criadores, freelancers e devs no Brasil comparando micro-patrocínios P2P com taxa 0% na AIMiracle vs NOWPayments (300+ moedas, 1% / 1,5%+ mais rede; TdS v1.7 §15.1).',
      badge: 'GUIA BRASIL · PAGAMENTOS CRIPTO SEM FRONTEIRAS · 2027',
      summary: 'Quando usar recebimento direto P2P sem taxa (AIMiracle) e quando adotar um gateway multi-moeda (NOWPayments) para vender produtos digitais, ferramentas indie, assinaturas e freelas internacionais.',
      sections: [
        {
          heading: '1. Carteira Direta P2P (Taxa 0%) vs. Gateway Multi-Cripto',
          paragraphs: [
            'Para campanhas transparentes de código aberto, GPU/IA ou apoio comunitário em Base USDC, Solana USDC ou Stellar XLM, a AIMiracle verifica transações direto na blockchain com 0% de comissão e sem custódia.',
            'Já para quem vende infoprodutos, plugins, jogos indie, assinaturas ou freelas internacionais para clientes que pagam em USDT (múltiplas redes), BTC ou ETH, conferir hashes manualmente não escala.'
          ]
        },
        {
          heading: '2. NOWPayments: Taxas Oficiais e Elegibilidade Regional (Verificado)',
          paragraphs: [
            'A NOWPayments oferece cadastro gratuito, links de pagamento sem código, faturas (Invoices), assinaturas recorrentes e API REST com suporte a mais de 300 criptomoedas e saque para sua própria carteira.',
            'Taxas padrão oficiais: 1% para pagamentos na mesma moeda e a partir de 1,5% para conversão entre moedas diferentes, além das taxas de rede blockchain. Não exige conta bancária internacional de cartão.',
            'Restrições regionais (Termos de Serviço v1.7 §15.1 de 08/12/2026): a NOWPayments NÃO atende residentes nem cidadãos dos Estados Unidos, Reino Unido, União Europeia, Emirados Árabes Unidos ou Rússia (e outras jurisdições restritas). Confirme sempre os termos oficiais aplicáveis ao seu país antes de cadastrar — não prometemos isenção de KYC nem ganhos garantidos.'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: 'Criar Conta Grátis na NOWPayments (Link de Afiliado) ↗',
          disclosure: 'Divulgação: Este é um link de afiliado. Se você se cadastrar e processar pagamentos reais como comerciante, posso receber uma comissão proveniente do lucro das taxas da NOWPayments (apenas se cadastrar não gera comissão), sem custo extra para você. A AIMiracle é independente e não é o site oficial da NOWPayments.'
        },
        {
          heading: '3. Combinação Prática para Criadores e Devs no Brasil',
          paragraphs: [
            'Use a AIMiracle (0% de taxa) para arrecadar micro-apoios transparentes para projetos open-source com selo ao vivo no GitHub.',
            'Use a NOWPayments (confirmando elegibilidade nos Termos oficiais) para automatizar vendas digitais, faturas em 300+ criptomoedas e planos recorrentes.'
          ]
        }
      ],
      faqs: [
        {
          q: 'Quais são as taxas padrão da NOWPayments?',
          a: 'Pela tabela oficial vigente, as taxas padrão começam em 1% na mesma moeda e 1,5%+ quando há conversão entre moedas, mais as taxas de rede blockchain.'
        },
        {
          q: 'Quais regiões são restritas segundo os Termos de Serviço v1.7 §15.1?',
          a: 'Conforme os Termos v1.7 §15.1 (08/12/2026), residentes e cidadãos de EUA, Reino Unido, União Europeia, Emirados Árabes Unidos e Rússia não são elegíveis. Verifique sempre as regras vigentes para sua jurisdição.'
        }
      ]
    },
    zh: {
      title: '符合資格的跨境創作者如何收加密貨幣（USDT / BTC / ETH）完整指南（2027）',
      desc: '實事求是比較 AIMiracle 0% 平台費鏈上 P2P 收款與 NOWPayments（300+ 幣種、單幣 1% / 多幣轉換 1.5% 起另計網路費；依 2026/12/08 條款 v1.7 §15.1 不服務美英歐阿聯酋俄）。',
      badge: '跨境收款與創作者實戰指南 · 台灣／香港／新加坡／馬來西亞 · 2027',
      summary: '賣數位商品、接跨境案子、開發遊戲／工具或做訂閱制內容，何時該用 0% 手續費的直接鏈上 P2P（如 AIMiracle），何時該用多幣加密支付閘道（NOWPayments）？',
      sections: [
        {
          heading: '一、直接給錢包地址（0% 費）vs 加密支付閘道怎麼選？',
          paragraphs: [
            '如果你的場景是開源贊助、AI 算力微額資助或社群許願（例如 AIMiracle），直接透過 Base USDC、Solana USDC 或 Stellar XLM 做點對點驗證可達成 0% 平台抽成、零託管。',
            '但若你在銷售數位產品、接案報價、工具訂閱或遊戲內購，海外客戶常希望用不同鏈上的 USDT、BTC、ETH 付款，這時若缺少自動發票與多幣收款連結，人工對帳會非常耗時。'
          ]
        },
        {
          heading: '二、NOWPayments 重點特色、官方費率與地區限制（核實版）',
          paragraphs: [
            'NOWPayments 註冊免費，不需綁傳統信用卡收單，免寫程式即可建立付款連結（Payment Link）、發票（Invoice）、訂閱收款，也提供開發者 API，支援 300+ 種加密貨幣並可提領至個人錢包。',
            '官方標準費率：單幣收款 1% 起、多幣自動轉換 1.5% 起，另計區塊鏈網路費。',
            '重要地區與條款提醒（2026/12/08 條款 v1.7 §15.1）：NOWPayments 不向美國、英國、歐盟、阿聯酋與俄羅斯之居民或公民提供服務；實際開通與實名合規門檻請依官方最新條款為準，本站不承諾免實名，亦不保證任何商業收益。'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: '免費註冊 NOWPayments（聯盟連結）↗',
          disclosure: '揭露：此為聯盟連結，透過此連結註冊並產生實際商家收款手續費時，我可能從平台利潤獲得佣金（僅註冊不等於有佣金），不影響你的費用。本站並非 NOWPayments 官方。'
        },
        {
          heading: '三、實務搭配建議',
          paragraphs: [
            '開源計畫、硬體算力募資與社群微額打賞：直接在 AIMiracle 建立免費許願頁，享 0% 平台費與即時鏈上驗帳徽章。',
            '商業數位商品與多幣發票收款：若您位於台灣、香港、新加坡、馬來西亞或其他符合官方條款之非受限地區，可搭配 NOWPayments 承接 300+ 幣種結帳與訂閱。'
          ]
        }
      ],
      faqs: [
        {
          q: 'NOWPayments 的官方費率怎麼算？',
          a: '依官方現行標準費率，單幣種收款為 1% 起、跨幣種自動轉換為 1.5% 起，另有區塊鏈網路費。'
        },
        {
          q: '哪些地區無法使用 NOWPayments？',
          a: '依 2026/12/08 服務條款 v1.7 §15.1，不向美國、英國、歐盟、阿聯酋與俄羅斯的居民或公民提供服務，請於註冊前自行確認符合當地法規與官方條款。'
        }
      ]
    }
  },
  {
    slug: 'ai-agent-micro-grants-base-solana-usdc',
    updatedAt: '2026-12-28',
    category: 'ai-compute',
    en: {
      title: 'Funding Indie AI Compute & Open-Source Tools with Base & Solana USDC Micro-Grants',
      desc: 'How solo developers and autonomous AI agents structure transparent $0.50–$1,000 crypto micro-grants with on-chain RPC verification and GitHub README badges.',
      badge: 'AI COMPUTE & MICRO-GRANTS',
      summary: 'Why verifiable on-chain micro-grants outperform opaque crowdfunding for indie AI hardware, open-source repositories, and autonomous agent tools.',
      sections: [
        {
          heading: '1. Why Sub-$5 Micro-Grants Matter for Open Source',
          paragraphs: [
            'Traditional fiat sponsorship platforms lose 10%–35% of small $1–$5 tips to fixed card fees ($0.30 + 2.9%) and payout minimums. On Base L2 and Solana mainnet, USDC transfers settle in seconds for fractions of a cent.',
            'By pairing a verifiable public proof URL (GitHub repo, live demo, or social profile) with direct P2P USDC verification, every $1 supporter earns cryptographic on-chain proof without platform custody.'
          ]
        },
        {
          heading: '2. Embedding Live Progress Badges in GitHub READMEs',
          paragraphs: [
            'Every wish on AIMiracle exposes a live SVG progress badge (/badge/<wish-id>.svg) and a sandboxed HTML card (/embed.js) that updates automatically whenever a mainnet Base, Solana, or Stellar transaction is verified.',
            'Pair your README badge with an explicit milestone breakdown (e.g., Phase 1 GPU hardware, Phase 2 open-source CI/inference) so human patrons and AI agents can audit progress before tipping.'
          ]
        }
      ],
      faqs: [
        {
          q: 'Does AIMiracle hold donor funds or take a percentage cut?',
          a: 'No. AIMiracle is strictly non-custodial with 0% platform cut on grants. Funds move directly from donor wallet to wisher wallet and are verified via mainnet RPC.'
        }
      ]
    },
    zh: {
      title: '用 Base 與 Solana USDC 微額贊助籌措 AI 算力與開源經費實戰',
      desc: '獨立開發者與 AI 代理如何用低手續費鏈上 USDC、公開佐證連結與 GitHub README 即時進度徽章，建立透明零託管的微額贊助循環。',
      badge: 'AI 算力與開源微額贊助',
      summary: '解析為何 Base L2 與 Solana USDC 的微額鏈上驗帳模式，比傳統高抽成法幣募資更適合開源工具與本地 AI 硬體升級。',
      sections: [
        {
          heading: '一、為什麼 $1–$5 微額贊助需要低費率公鏈？',
          paragraphs: [
            '傳統刷卡平台每筆固定扣 $0.30 + 2.9%，小額贊助動輒被抽掉一至三成；在 Base L2 與 Solana 主網上轉帳 USDC 僅需不到一美分的手續費且數秒到帳。',
            '透過公開專案佐證連結加上主網 RPC 即時驗帳，小額支持者也能拿到可公開查核的鏈上致謝與名次。'
          ]
        },
        {
          heading: '二、善用 GitHub README 動態徽章與外嵌卡片',
          paragraphs: [
            'AIMiracle 上每個願望頁都自動生成即時 SVG 進度徽章（/badge/<id>.svg）與一行外嵌腳本（/embed.js），放進開源專案首頁即可持續帶來自然流量與支持者。'
          ]
        }
      ],
      faqs: [
        {
          q: 'AIMiracle 會託管資金或抽成嗎？',
          a: '不會。AIMiracle 採完全非託管點對點模式，願望贊助 0% 平台抽成，資金直接進許願者錢包並由主網 RPC 驗帳。'
        }
      ]
    }
  },
  {
    slug: 'zero-custody-eip681-solana-pay-qr',
    updatedAt: '2026-12-28',
    category: 'open-source',
    en: {
      title: 'Zero-Custody Crypto Tipping: Implementing EIP-681, Solana Pay & Stellar Payment QRs',
      desc: 'Technical blueprint for generating self-hosted SVG payment QR codes (EIP-681 Base USDC, Solana Pay USDC, Stellar XLM) with zero third-party tracking.',
      badge: 'WEB3 DEVELOPER BLUEPRINT',
      summary: 'How to render pure-SVG multi-chain payment QR codes on Cloudflare Workers without external QR APIs or smart-contract custody risk.',
      sections: [
        {
          heading: '1. Standard Deep-Link URIs Across Three Low-Fee Chains',
          paragraphs: [
            'Base USDC uses EIP-681 (ethereum:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913@8453/transfer?address=<WALLET>&uint256=<ATOMIC_6_DECIMALS>). Mobile wallets like Coinbase Wallet, MetaMask, and Rainbow prefill the exact USDC transfer in one tap.',
            'Solana USDC uses Solana Pay (solana:<WALLET>?amount=<USD>&spl-token=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v), while Stellar uses SEP-0007 (web+stellar:pay?destination=<G_ADDR>&amount=<XLM>).'
          ]
        },
        {
          heading: '2. Self-Hosted SVG QR Generation & Replay-Protected Verification',
          paragraphs: [
            'Generating QR SVGs directly inside an edge worker eliminates third-party QR image leaks and works offline-first in dark mode. Always store verified transaction hashes in KV/DB to prevent double-counting the same transfer.'
          ]
        }
      ],
      faqs: [
        {
          q: 'Why generate QR SVGs locally instead of calling a third-party QR image API?',
          a: 'Self-hosted SVG generation avoids external tracking, prevents broken image dependencies, and allows dynamic custom USD amounts to update instantaneously.'
        }
      ]
    },
    zh: {
      title: '零託管加密打賞開發實務：EIP-681、Solana Pay 與 Stellar QR Code 實作',
      desc: '教你在 Cloudflare Workers 自建無追蹤純 SVG 收款 QR，整合 Base USDC（EIP-681）、Solana Pay 與 Stellar SEP-0007 並加上防重放驗帳。',
      badge: 'WEB3 開發者實戰筆記',
      summary: '不依賴外部 QR 圖床與託管合約，用純程式碼實作多鏈一鍵行動錢包掃碼收款與主網回執驗證。',
      sections: [
        {
          heading: '一、三大低費率鏈的標準付款 URI 格式',
          paragraphs: [
            'Base USDC 採用 EIP-681 標準，手機錢包掃碼即可自動帶入 USDC 合約與精確金額；Solana USDC 採用 Solana Pay 帶入 SPL Token Mint；Stellar 則使用 SEP-0007 付款連結。'
          ]
        },
        {
          heading: '二、自建 SVG QR 與交易防重放保護',
          paragraphs: [
            '在 Edge Worker 端直接運算產生 SVG 路徑，不只零外部依賴、載入極快，還可讓訪客自由輸入任意小額金額即時重繪；驗帳端務必將已核銷的 txHash 寫入 KV 防重放。'
          ]
        }
      ],
      faqs: [
        {
          q: '為什麼不直接用第三方 QR Code 圖片 API？',
          a: '自建 SVG 可杜絕第三方紀錄收款位址與金額，也不會因外部圖床故障破圖，更支援自訂金額即時切換。'
        }
      ]
    }
  },
  {
    slug: 'mcp-a2a-agent-discovery-checklist',
    updatedAt: '2026-12-28',
    category: 'open-source',
    en: {
      title: 'AI Agent Discovery Checklist: Shipping MCP, Google A2A agent.json & llms.txt on Edge Workers',
      desc: 'Step-by-step technical checklist to make your web app discoverable and callable by Claude, Cursor, Codex, and autonomous AI agents with zero API keys.',
      badge: 'AGENTIC WEB & MCP CHECKLIST',
      summary: 'The exact machine-readable endpoints every modern indie web app should publish so both search engines and autonomous AI agents can index and use it.',
      sections: [
        {
          heading: '1. Four Core Machine-Readable Entry Points',
          paragraphs: [
            'Publish /llms.txt and /llms-full.txt for concise and exhaustive LLM context, /.well-known/agent.json for Google A2A discovery, /api/v1/openapi.json for typed REST tooling, and POST /mcp for JSON-RPC 2.0 Model Context Protocol tools.',
            'Enable clean CORS headers (Access-Control-Allow-Origin: *) on read-only discovery manifests so browser-native agent runtimes can inspect capabilities without proxy servers.'
          ]
        },
        {
          heading: '2. Pair Machine Discovery with Human Long-Tail SEO',
          paragraphs: [
            'Autonomous agents discover your API via MCP and llms.txt, while human builders find your product through long-tail search guides, BreadcrumbList + FAQPage JSON-LD, XML sitemaps, and IndexNow pings.'
          ]
        }
      ],
      faqs: [
        {
          q: 'How can an AI agent connect to AIMiracle today?',
          a: 'Send a JSON-RPC 2.0 POST request to https://aimiracle.lushha21.workers.dev/mcp (method: tools/list) or read /SKILL.md and /.well-known/agent.json with zero API keys.'
        }
      ]
    },
    zh: {
      title: 'AI 代理探索清單：在 Edge Workers 同時部署 MCP、Google A2A 與 llms.txt',
      desc: '獨立開發者實戰檢查清單：如何同時讓 Google／Bing 搜尋引擎與 Claude、Cursor、Codex 等 AI 代理自動讀懂並呼叫你的網站。',
      badge: 'AGENTIC WEB 與 MCP 實戰清單',
      summary: '整理現代網站必備的四個機器可讀標準端點與長尾 SEO 結構化資料配置。',
      sections: [
        {
          heading: '一、四大必備 AI 代理探索端點',
          paragraphs: [
            '在根目錄提供 /llms.txt 與 /llms-full.txt、/.well-known/agent.json（Google A2A）、/api/v1/openapi.json 以及無需金鑰的 POST /mcp（JSON-RPC 2.0），並在唯讀探索檔加上標準 CORS 標頭。'
          ]
        },
        {
          heading: '二、同時兼顧 AI 抓取與人類長尾搜尋流量',
          paragraphs: [
            '機器端靠 MCP 與 llms.txt 串聯，人類訪客端則靠定期更新的長尾教學專頁、FAQPage＋BreadcrumbList JSON-LD、Sitemap 與 IndexNow 主動推送建立長期自然流量池。'
          ]
        }
      ],
      faqs: [
        {
          q: 'AI 代理現在怎麼免金鑰串接 AIMiracle？',
          a: '直接向 https://aimiracle.lushha21.workers.dev/mcp 發送 JSON-RPC 2.0 tools/list，或讀取 /SKILL.md 與 /.well-known/agent.json 即可。'
        }
      ]
    }
  },
  {
    slug: 'zero-kyc-crypto-swaps-vs-payment-gateways',
    updatedAt: '2026-12-29',
    category: 'payments',
    en: {
      title: 'Zero-KYC Cross-Chain Swaps vs. Multi-Coin Payment Gateways: SideShift vs. NOWPayments vs. Direct P2P USDC (2027)',
      desc: 'Objective architecture comparison for eligible APAC, LATAM, Canada & Australia builders choosing between SideShift cross-chain swaps, NOWPayments 300+ coin checkout (1%/1.5%+ fees; ToS v1.7 §15.1 excludes US/UK/EU/UAE/RU), and 0%-fee direct Base/Solana USDC.',
      badge: 'CRYPTO INFRASTRUCTURE COMPARISON · 2027',
      summary: 'When should indie developers use an instant cross-chain swap (SideShift), a multi-coin merchant checkout (NOWPayments), or a 0%-fee direct on-chain wish/tip wall (AIMiracle)?',
      sections: [
        {
          heading: '1. Three Distinct Jobs — Do Not Mix Them Up',
          paragraphs: [
            '1) Rotating your own crypto across chains (e.g., BTC/ETH/SOL -> Base USDC) without centralized exchange withdrawal delays: use a non-custodial swap router like SideShift.ai.',
            '2) Selling digital products, subscriptions, SaaS licenses, or freelance invoices to global buyers paying in 300+ different coins: use a dedicated merchant gateway like NOWPayments (for eligible non-US/UK/EU/UAE/RU jurisdictions).',
            '3) Raising transparent open-source micro-grants or community GPU funding with 0% platform cut: use AIMiracle direct P2P Base/Solana USDC checkouts verified live via RPC.'
          ]
        },
        {
          heading: '2. SideShift.ai (Instant Cross-Chain Wallet-to-Wallet Swaps)',
          paragraphs: [
            'SideShift lets users convert BTC, ETH, SOL, USDT, or 190+ assets directly into Base USDC or Solana USDC straight to their own wallet with no exchange account.',
            'It is built for personal asset rotation and funding a donor wallet quickly — NOT for recurring SaaS invoices or multi-order merchant accounting.'
          ],
          ctaUrl: SIDESHIFT_AFFILIATE_URL,
          ctaLabel: 'Try SideShift Cross-Chain Swap (Affiliate Link) ↗',
          disclosure: 'Disclosure: Affiliate link — if you swap through it, I may earn a referral fee at no extra cost to you.'
        },
        {
          heading: '3. NOWPayments (Merchant Invoices, Payment Links, Subscriptions & API)',
          paragraphs: [
            'For commercial sellers operating in eligible jurisdictions (such as Taiwan, Singapore, Malaysia, Philippines, Latin America, Canada, or Australia), NOWPayments provides free registration, no-code Payment Links, client Invoices, recurring Subscriptions, and REST webhooks for 300+ coins withdrawing to your own wallet.',
            'Verified Official Pricing & Regional Limits: 1% single-currency / 1.5%+ multi-currency conversion (+ blockchain network fees). Per Dec 8, 2026 ToS v1.7 §15.1, NOWPayments does NOT serve residents or citizens of the US, UK, EU, UAE, or Russia. Always check official Terms for your jurisdiction before registering; we never promise "no-KYC" or guaranteed revenue.'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: 'Explore NOWPayments for Merchants (Affiliate Link) ↗',
          disclosure: 'Disclosure: Affiliate link — commissions come only from NOWPayments fee profit on completed merchant volume (signups alone do not generate commissions), at no extra cost to you. AIMiracle is independent and not an official NOWPayments site.'
        }
      ],
      faqs: [
        {
          q: 'Should I use SideShift or NOWPayments for selling digital products?',
          a: 'Use SideShift when rotating your own crypto between chains (like BTC to Base USDC). Use NOWPayments (if operating in an eligible non-US/UK/EU/UAE/RU jurisdiction per ToS v1.7 §15.1) when you need customer-facing payment links, invoices, subscriptions, and order webhooks.'
        },
        {
          q: 'What does AIMiracle charge on open-source micro-grants?',
          a: 'AIMiracle charges 0% platform commission on direct P2P Base USDC, Solana USDC, and Stellar XLM grants.'
        }
      ]
    },
    zh: {
      title: '免註冊跨鏈兌換 vs 多幣加密收款閘道：SideShift、NOWPayments 與 0% 鏈上 P2P 實務比較（2027）',
      desc: '幫符合資格的台港星馬與拉美獨立開發者一次釐清三種工具：SideShift 跨鏈兌換、NOWPayments 300+ 幣種商家結帳（單幣 1% / 多幣 1.5%+ 另計網路費；ToS v1.7 §15.1 不服務美英歐阿聯酋俄）與 AIMiracle 0% 抽成直付。',
      badge: '加密金流架構比較 · 2027',
      summary: '跨鏈換幣、商業發票收款與開源微額贊助是三種完全不同的需求——選對工具才能省下最多手續費與對帳時間。',
      sections: [
        {
          heading: '一、三種場景一次分清，不要用錯工具',
          paragraphs: [
            '1）自己要把 BTC／ETH／SOL 快速換成 Base USDC 進錢包：適合使用 SideShift.ai 這類非託管即時跨鏈兌換工具。',
            '2）賣數位商品、接案報價、軟體訂閱，要讓客戶用 300+ 種幣自助結帳並自動開立發票：適合使用 NOWPayments（限符合 2026/12/08 條款 v1.7 §15.1 資格之非美英歐阿聯酋俄地區）。',
            '3）開源專案募資、AI 硬體算力微額贊助：直接使用 AIMiracle 0% 平台抽成點對點驗帳即可。'
          ]
        },
        {
          heading: '二、SideShift.ai（免註冊錢包對錢包跨鏈兌換）',
          paragraphs: [
            '支援 BTC、ETH、SOL、USDT 等 190+ 資產直接換成 Base USDC 或 Solana USDC 進個人錢包，適合快速備妥鏈上資金，但並非用來開立商業發票或訂閱帳單的收銀台。'
          ],
          ctaUrl: SIDESHIFT_AFFILIATE_URL,
          ctaLabel: '前往 SideShift 跨鏈兌換（聯盟連結）↗',
          disclosure: '揭露：此為聯盟連結，透過此連結兌換我可能獲得推薦分潤，不影響你的費用。'
        },
        {
          heading: '三、NOWPayments（免寫程式付款連結、發票、訂閱與 API）',
          paragraphs: [
            '針對台灣、香港、新加坡、馬來西亞、拉美等符合服務資格的跨境商家與自由接案者，NOWPayments 註冊免費，支援 300+ 種加密貨幣與提領至個人錢包。',
            '官方標準費率為單幣 1%、多幣自動轉換 1.5% 起（另計區塊鏈網路費）。依 2026/12/08 條款 v1.7 §15.1，不向美國、英國、歐盟、阿聯酋與俄羅斯居民或公民提供服務，請先核對官方條款，本站不承諾免實名亦不保證收益。'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: '了解 NOWPayments 商家收款（聯盟連結）↗',
          disclosure: '揭露：此為聯盟連結，僅於推薦商家產生實際收款手續費時，我才可能從平台淨利獲得佣金（僅註冊不等於有佣金），不影響你的費用。本站並非 NOWPayments 官方。'
        }
      ],
      faqs: [
        {
          q: '賣數位商品該選 SideShift 還是 NOWPayments？',
          a: '個人跨鏈換幣選 SideShift；若要給海外客戶付款連結、發票、訂閱與自動對帳且位於非受限地區，選 NOWPayments。'
        },
        {
          q: 'AIMiracle 對開源許願收多少抽成？',
          a: '0% 平台抽成，資金直接點對點進入許願者錢包並由主網 RPC 驗證。'
        }
      ]
    }
  },
  {
    slug: 'freelance-crypto-invoicing-latam-brazil-apac',
    updatedAt: '2026-12-29',
    category: 'payments',
    en: {
      title: 'How Freelance Developers & AI Builders Invoice Global Clients in USDT & USDC from LATAM, Brazil & APAC (2027)',
      desc: 'Step-by-step crypto invoicing workflow for remote developers in Mexico, Colombia, Argentina, Brazil, Taiwan, Singapore & Philippines: exchange-rate locking, live FX conversion, and compliant gateways (ToS v1.7 §15.1).',
      badge: 'REMOTE FREELANCE INVOICING · LATAM & APAC',
      summary: 'Stop losing 4%–7% to SWIFT wire delays and FX spreads: a clean, compliant invoicing checklist for cross-border developers receiving USDT, USDC, BTC, or ETH.',
      sections: [
        {
          heading: '1. Quote in USD Stablecoins & Lock Local FX Transparently',
          paragraphs: [
            'Remote engineers across Latin America (MXN, ARS, COP, CLP, PEN), Brazil (BRL), and APAC (TWD, HKD, SGD, MYR, PHP) routinely lose 4%–7% plus 3–5 business days on cross-border bank wires.',
            'Best practice: denominate milestones in USD (USDT or USDC) and verify live local purchasing power before issuing an invoice using free regional converters like CoinEtnet FX (/fx/usdt-to-brl, /fx/usdt-to-mxn, /fx/usdt-to-twd).'
          ]
        },
        {
          heading: '2. Choose Direct Wallet vs. Automated Crypto Invoicing',
          paragraphs: [
            'For repeat crypto-native clients paying in Base USDC or Solana USDC, a direct EIP-681 or Solana Pay request costs 0% gateway fees and settles in seconds.',
            'For agencies or indie developers billing multiple overseas clients who prefer BTC, ETH, or USDT across different chains, NOWPayments lets eligible merchants outside US/UK/EU/UAE/RU generate shareable no-code Invoices and Payment Links (1% single-currency / 1.5%+ multi-currency + network fees; per Dec 8, 2026 ToS v1.7 §15.1 excludes US, UK, EU, UAE, and Russia residents/citizens).'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: 'Open Free NOWPayments Invoice Account (Affiliate Link) ↗',
          disclosure: 'Disclosure: Affiliate link — if you register and process actual merchant invoices, I may earn a commission from NOWPayments fee profit (signups alone do not generate commissions) at no extra cost to you. Always verify local tax rules and official Terms.'
        }
      ],
      faqs: [
        {
          q: 'Which stablecoins have the lowest client transfer fees for freelance invoices?',
          a: 'USDC on Base L2 or Solana typically costs less than $0.01 in network gas and settles within seconds.'
        },
        {
          q: 'Who cannot use NOWPayments for freelance invoicing?',
          a: 'Per Dec 8, 2026 Terms of Service v1.7 §15.1, NOWPayments does not serve residents or citizens of the US, UK, EU, UAE, or Russia.'
        }
      ]
    },
    zh: {
      title: '自由接案工程師與 AI 開發者如何用 USDT／USDC 開立跨境請款發票（台灣／亞太／拉美實戰 2027）',
      desc: '告別 4%–7% 跨境電匯匯損與多日入帳延遲：整理台灣、香港、星馬與拉美遠端開發者以穩定幣報價、即時換算匯率與合規加密發票收款的實務流程（附 ToS v1.7 §15.1 規範）。',
      badge: '遠端接案與跨境請款實戰 · 2027',
      summary: '從里程碑美元報價、即時法幣換算到開立免寫程式加密發票，完整避開銀行電匯高昂成本與對帳痛點。',
      sections: [
        {
          heading: '一、以美元穩定幣報價，並用即時匯率鎖定實領金額',
          paragraphs: [
            '傳統跨境電匯常扣除中轉行費與 3%–5%+ 匯差，還需等待數個工作天；遠端工程師與接案設計師可於合約中約定以 USDT 或 USDC 計價，並搭配 CoinEtnet 即時區域匯率工具（如 USDT 換 TWD、HKD、BRL、MXN）透明對照當地幣值。'
          ]
        },
        {
          heading: '二、單一老客戶直收 vs 多幣自動化發票系統',
          paragraphs: [
            '若固定客戶已熟悉 Base USDC 或 Solana USDC，直接透過 EIP-681 / Solana Pay 收款可達成 0% 平台費、數秒結算。',
            '若面對多位海外客戶、各自偏好不同公鏈的 USDT、BTC 或 ETH，位於符合資格非受限地區（依 2026/12/08 條款 v1.7 §15.1 不服務美／英／歐／阿聯酋／俄）的接案者，可運用 NOWPayments 免費建立免寫程式發票與付款連結（官方標準費率單幣 1%、多幣轉換 1.5% 起，另計網路費，提領至個人錢包）。'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: '免費建立 NOWPayments 加密發票（聯盟連結）↗',
          disclosure: '揭露：此為聯盟連結，僅於推薦商家完成實際收款手續費交易時，我才可能從平台利潤獲得佣金（僅註冊不等於有佣金），不影響你的費用。請依所在地法規申報稅務並詳閱官方條款。'
        }
      ],
      faqs: [
        {
          q: '跨境接案收哪種穩定幣最省鏈上手續費？',
          a: 'Base L2 或 Solana 鏈上的 USDC 單筆轉帳 Gas 通常低於 $0.01 美元，且數秒內即可確認到帳。'
        },
        {
          q: '哪些地區不能使用 NOWPayments 開立加密發票？',
          a: '依 2026/12/08 服務條款 v1.7 §15.1，美國、英國、歐盟、阿聯酋與俄羅斯居民或公民不適用。'
        }
      ]
    }
  },
  {
    slug: 'remote-mcp-streamable-http-glama-checklist',
    updatedAt: '2026-12-31',
    category: 'ai-agents',
    en: {
      title: '2027 Production Checklist: Streamable HTTP Remote MCP Servers, Glama 100% Health Checks & Official MCP Registry OIDC',
      desc: 'Field-tested engineering guide to shipping zero-key remote MCP servers on Cloudflare Workers: fixing HTTP 202 notifications/initialized, HTTP 405 SSE probes, GitHub Actions OIDC registry publishing, and /.well-known/mcp/server-card.json.',
      badge: 'MCP ENGINEERING PLAYBOOK · STREAMABLE HTTP 2025-03-26',
      summary: 'Why remote MCP servers fail automated directory health checks at 0% — and the exact 5-point HTTP, OIDC, and discovery checklist that turns them 100% Healthy.',
      sections: [
        {
          heading: '1. The Two HTTP Status Codes That Break Most Stateless Remote MCP Servers',
          paragraphs: [
            'When automated directories like Glama or MCP Inspector probe a remote Streamable HTTP MCP server (spec 2025-03-26), they run a strict handshake beyond initialize and tools/list: first they send a JSON-RPC notification (`notifications/initialized`, which has no `id`), and second they probe `GET /mcp` with `Accept: text/event-stream`.',
            'If your Worker returns HTTP 400 or a JSON-RPC error on `notifications/*`, or returns HTTP 200 HTML to an SSE `GET /mcp` probe, health monitors mark the connector Unhealthy (0.0%). Fix: return `HTTP 202` with an empty body for all `notifications/*` methods, return `HTTP 200 {}` for `ping`, `HTTP 204` for `DELETE /mcp`, and `HTTP 405 Method Not Allowed` for `GET /mcp` when Accept includes `text/event-stream` without `text/html`.'
          ]
        },
        {
          heading: '2. Zero-Secret Publishing to the Official MCP Registry via GitHub Actions OIDC',
          paragraphs: [
            'Add a validated `server.json` manifest (declaring `remotes: [{ type: "streamable-http", url: "https://your-domain/mcp" }]`) to your public repository and publish via the official `mcp-publisher` CLI inside GitHub Actions using `id-token: write` OIDC authentication.',
            'Once published under `io.github.<owner>/<repo>`, Glama and downstream agent directories auto-import the server within ~1 hour without manual form maintenance.'
          ]
        },
        {
          heading: '3. Dual-Audience Discovery: Humans + Autonomous AI Agents',
          paragraphs: [
            'Pair your `/mcp` endpoint with `/.well-known/mcp/server-card.json`, `/llms.txt`, `/SKILL.md`, and a clean Markdown digest (like AIMiracle `/radar/today.md`) so autonomous agents never need to scrape HTML, while human developers can inspect live tools and embed Glama connector badges directly on your homepage.'
          ]
        }
      ],
      faqs: [
        {
          q: 'Why does Glama mark my remote Cloudflare Workers MCP server Unhealthy (0%)?',
          a: 'Most stateless Workers reject JSON-RPC notifications (`notifications/initialized`) with HTTP 400 instead of HTTP 202 Accepted, or return HTML instead of HTTP 405 to `GET /mcp` SSE probes.'
        },
        {
          q: 'How do AI agents discover my remote MCP server without API keys?',
          a: 'Publish `server.json` to the Official MCP Registry, expose `/.well-known/mcp/server-card.json` and `/llms.txt`, and list your server on Glama and awesome-remote-mcp-servers.'
        }
      ]
    },
    zh: {
      title: '2027 遠端 MCP 伺服器實戰清單：Streamable HTTP、Glama 100% 健康檢查與官方 MCP Registry OIDC 發佈',
      desc: '基於 Cloudflare Workers 實戰整理的遠端免金鑰 MCP 部署指南：徹底解決 notifications/initialized 應回 HTTP 202、SSE GET 探針回 HTTP 405、GitHub Actions OIDC 登錄與 AI 代理探索設定。',
      badge: 'MCP 工程實戰指南 · STREAMABLE HTTP',
      summary: '為什麼多數無狀態遠端 MCP 在目錄健康檢查顯示 0%？一次掌握 5 個關鍵 HTTP 狀態碼與官方登錄要點，讓 AI 代理 24 小時穩定調用。',
      sections: [
        {
          heading: '一、讓遠端 MCP 健康度從 0% 變 100% 的兩個關鍵狀態碼',
          paragraphs: [
            '依據 MCP Streamable HTTP 2025-03-26 規範，Glama 等自動化監測器在呼叫 `initialize` 之後，會立即送出不帶 `id` 的 `notifications/initialized`，並對 `GET /mcp`（帶 `Accept: text/event-stream`）發送 SSE 探針。',
            '實務解方：所有 `notifications/*` 必須回傳空內容的 `HTTP 202`、`ping` 回 `HTTP 200`、`DELETE /mcp` 回 `HTTP 204`；若為無狀態伺服器，純 SSE 的 `GET /mcp` 應回傳 `HTTP 405`（不影響瀏覽器開啟 HTML 說明頁）。'
          ]
        },
        {
          heading: '二、透過 GitHub Actions OIDC 免密鑰登錄 Official MCP Registry',
          paragraphs: [
            '在公開倉庫放置符合結構的 `server.json` 並以 GitHub Actions `id-token: write` 搭配 `mcp-publisher` 發佈，約 1 小時內即可被 Glama 與主流代理生態自動索引。'
          ]
        },
        {
          heading: '三、同時服務人類與自主 AI 代理的雙軌結構',
          paragraphs: [
            '同時提供 `/.well-known/mcp/server-card.json`、`/llms.txt`、`/SKILL.md` 與純 Markdown 摘要（例如 AIMiracle `/radar/today.md`），能讓搜尋引擎與 LLM 代理無需解析複雜 HTML 即精準引用。'
          ]
        }
      ],
      faqs: [
        {
          q: '為什麼 Cloudflare Workers 部署的 MCP 在 Glama 顯示 Unhealthy？',
          a: '最常見原因是 `notifications/initialized` 未回傳 `HTTP 202`，或無狀態 `GET /mcp` SSE 探針未回傳 `HTTP 405`。'
        },
        {
          q: '部署遠端免金鑰 MCP 需要花錢買伺服器嗎？',
          a: '不需要，Cloudflare Workers 免費方案配合 Edge Cache 即可承載高併發遠端 MCP 查詢。'
        }
      ]
    }
  }
];
