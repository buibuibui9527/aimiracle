import { escHtml } from './security.js';

export const NOWPAYMENTS_AFFILIATE_URL = 'https://account.nowpayments.io/create-account?link_id=2969166355';
export const SIDESHIFT_AFFILIATE_URL = 'https://sideshift.ai/a/pAkgyUNP55';

export function renderSitewideAdSlot(lang = 'en') {
  const isZh = lang === 'zh';
  return `
  <section class="sitewide-ad-slot" aria-label="${isZh ? '贊助與合作夥伴專屬廣告位' : 'Dedicated Partner & Sponsor Slot'}" style="max-width:1160px;margin:24px auto 0;padding:0 20px;">
    <div style="background:linear-gradient(135deg,#0f1526,#121a2f);border:1px solid rgba(56,189,248,.28);border-radius:16px;padding:16px 18px;display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;align-items:center;">
      <div>
        <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:#38bdf8;font-weight:700;margin-bottom:5px;">
          ${isZh ? '合作夥伴與工具推薦 · 專屬廣告格' : 'PARTNER SPOTLIGHT · DEDICATED AD SLOT'}
        </div>
        <div style="font-weight:700;font-size:0.98rem;color:#f8fafc;margin-bottom:4px;">
          ${isZh ? '跨境數位商品／接案收加密貨幣：NOWPayments（300+ 幣種）' : 'Accept 300+ Cryptos for Eligible Cross-Border Creators: NOWPayments'}
        </div>
        <p style="margin:0 0 8px;font-size:0.82rem;color:#94a3b8;line-height:1.5;">
          ${isZh
            ? '免費註冊，免寫程式建立付款連結、發票、訂閱與 API，提領至個人錢包；官方標準費率單幣 1%、多幣轉換 1.5% 起（另計網路費）。依 2026/12/08 條款 §15 不向美／英／歐／阿聯酋／俄羅斯居民或公民提供服務，不承諾免實名。'
            : 'Free signup with no-code payment links, invoices, subscriptions & REST API, withdrawing to your own wallet. Standard fees: 1% single-coin / 1.5%+ multi-coin (+ network fees). Per Dec 8, 2026 ToS §15, not available to US, UK, EU, UAE, or Russia residents/citizens.'}
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <a href="${NOWPAYMENTS_AFFILIATE_URL}" target="_blank" rel="noopener noreferrer sponsored" style="display:inline-flex;align-items:center;padding:6px 12px;border-radius:9px;background:#0284c7;color:#fff;font-size:0.8rem;font-weight:700;text-decoration:none;">
            ${isZh ? '了解 NOWPayments（聯盟連結）↗' : 'Explore NOWPayments (Affiliate) ↗'}
          </a>
          <a href="/guides/accept-crypto-cross-border-creators${isZh ? '?lang=zh' : ''}" style="font-size:0.8rem;color:#38bdf8;font-weight:600;">
            ${isZh ? '完整費用與收款指南 →' : 'Read Full Comparison Guide →'}
          </a>
        </div>
        <div style="margin-top:6px;font-size:0.72rem;color:#64748b;">
          ${isZh
            ? '揭露：此為聯盟連結，透過此連結註冊，我可能獲得佣金，不影響你的費用。'
            : 'Disclosure: Affiliate link — if you sign up through it, I may earn a commission at no extra cost to you.'}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:8px;background:#0a0e1a;border:1px solid rgba(251,191,36,.32);border-radius:12px;padding:14px 16px;min-height:110px;">
        <div style="font-size:0.7rem;color:#fbbf24;letter-spacing:0.06em;text-transform:uppercase;font-weight:700;">${isZh ? '專屬全站贊助與廣告格（獨立招商中）' : 'DEDICATED SITEWIDE SPONSOR & AD SLOT'}</div>
        <div style="font-size:0.86rem;font-weight:700;color:#f8fafc;">${isZh ? '想讓全球 AI 開發者與加密用戶在每一頁看到你的產品？' : 'Put your Web3 / AI tool on every AIMiracle page & guide'}</div>
        <div style="font-size:0.78rem;color:#94a3b8;line-height:1.45;">${isZh ? '獨立專屬版位（不與其他網站混用廣告碼），支援 Base USDC 直接贊助或加密聯盟合作。' : 'Dedicated per-site sponsor slot (never cross-domain shared). Direct Base USDC sponsorship or verified crypto affiliate partnerships.'}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <a href="https://coinetnet.lushha21.workers.dev/?sponsor=1" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;padding:5px 11px;border-radius:8px;background:#ca8a04;color:#0b0f19;font-size:0.78rem;font-weight:700;text-decoration:none;">${isZh ? '預約贊助版位 ($19 Base USDC) ↗' : 'Book Sponsor Slot ($19 Base USDC) ↗'}</a>
          <a href="${SIDESHIFT_AFFILIATE_URL}" target="_blank" rel="noopener noreferrer sponsored" style="font-size:0.78rem;color:#38bdf8;font-weight:600;">${isZh ? 'SideShift 跨鏈兌換（聯盟）↗' : 'SideShift Swap (Affiliate) ↗'}</a>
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
      title: 'How Eligible Cross-Border Creators Accept Crypto (USDT, BTC, ETH) Without a Card Merchant Account',
      desc: 'Honest 2027 guide comparing 0%-fee P2P Base/Solana USDC micro-grants on AIMiracle vs NOWPayments (300+ coins, 1% single-coin / 1.5%+ multi-coin + network fees; excludes US/UK/EU/UAE/RU per ToS §15).',
      badge: 'CROSS-BORDER PAYMENTS · 2027 GUIDE',
      summary: 'Choosing between a 0%-fee direct P2P wallet (like AIMiracle) and a 300+ coin crypto payment gateway (NOWPayments) for digital products, indie tools, freelancing, and subscriptions.',
      sections: [
        {
          heading: '1. Direct P2P USDC vs. Multi-Coin Payment Gateway',
          paragraphs: [
            'If you run a transparent open-source wish or micro-grant campaign where donors already hold Base USDC, Solana USDC, or Stellar XLM, direct P2P checkouts like AIMiracle charge 0% platform cut and verify receipts straight against mainnet RPC.',
            'However, once you sell digital downloads, game assets, SaaS tools, freelance invoices, or recurring subscriptions to global buyers paying in USDT (multi-chain), BTC, ETH, or altcoins, reconciling raw wallet addresses by hand quickly breaks down.'
          ]
        },
        {
          heading: '2. NOWPayments Overview (Verified Official Pricing & Regional Terms)',
          paragraphs: [
            'NOWPayments is a crypto payment gateway offering free registration, no-code Payment Links, shareable Invoices, recurring Subscriptions, and a full REST API supporting 300+ cryptocurrencies with payouts to your own wallet.',
            'Official Standard Pricing: 1% for single-currency (same-coin) payments and 1.5%+ for multi-currency conversion, plus applicable blockchain network fees. No credit-card merchant account is required.',
            'Regional Eligibility (Dec 8, 2026 ToS v1.7 §15): NOWPayments does NOT provide services to residents or citizens of the United States, United Kingdom, European Union, United Arab Emirates, or Russia (or other restricted jurisdictions). Always verify eligibility and verification requirements directly in NOWPayments official Terms before registering — we never promise "no-KYC" onboarding or guaranteed income.'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: 'Create Free NOWPayments Account (Affiliate Link) ↗',
          disclosure: 'Disclosure: This is an affiliate link. If you sign up through it, I may earn a commission at no extra cost to you. AIMiracle is an independent platform, not an official NOWPayments site.'
        },
        {
          heading: '3. Practical Architecture Checklist for Indie Creators',
          paragraphs: [
            'Use AIMiracle (0% cut) when raising transparent community micro-grants for open-source work, GPUs, or social good in Base/Solana USDC or Stellar XLM.',
            'Use a multi-coin gateway like NOWPayments (if you operate in an eligible non-US/UK/EU/UAE/RU jurisdiction) when selling commercial digital products, recurring memberships, or multi-currency client invoices.'
          ]
        }
      ],
      faqs: [
        {
          q: 'What are NOWPayments standard fees?',
          a: 'Per NOWPayments official pricing, standard fees start at 1% for same-coin payments and 1.5%+ for multi-currency conversions, plus blockchain network fees.'
        },
        {
          q: 'Which countries are restricted under NOWPayments Terms of Service §15?',
          a: 'Under the Dec 8, 2026 Terms of Service v1.7 §15, NOWPayments does not provide services to residents or citizens of the US, UK, EU, UAE, or Russia. Always check official Terms for your jurisdiction.'
        }
      ]
    },
    zh: {
      title: '符合資格的跨境創作者如何收加密貨幣（USDT / BTC / ETH）完整指南（2027）',
      desc: '實事求是比較 AIMiracle 0% 平台費鏈上 P2P 收款與 NOWPayments（300+ 幣種、單幣 1% / 多幣轉換 1.5% 起另計網路費；依 2026/12/08 條款 §15 不服務美英歐阿聯酋俄）。',
      badge: '跨境收款與創作者實戰指南 · 2027',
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
            '重要地區與條款提醒（2026/12/08 條款 v1.7 §15）：NOWPayments 不向美國、英國、歐盟、阿聯酋與俄羅斯之居民或公民提供服務；實際開通與實名合規門檻請依官方最新條款為準，本站不承諾免實名，亦不保證任何商業收益。'
          ],
          ctaUrl: NOWPAYMENTS_AFFILIATE_URL,
          ctaLabel: '免費註冊 NOWPayments（聯盟連結）↗',
          disclosure: '揭露：此為聯盟連結，透過此連結註冊，我可能獲得佣金，不影響你的費用。本站並非 NOWPayments 官方。'
        },
        {
          heading: '三、實務搭配建議',
          paragraphs: [
            '開源計畫、硬體算力募資與社群微額打賞：直接在 AIMiracle 建立免費許願頁，享 0% 平台費與即時鏈上驗帳徽章。',
            '商業數位商品與多幣發票收款：若您位於非受限地區且具服務資格，可搭配 NOWPayments 承接 300+ 幣種結帳與訂閱。'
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
          a: '依 2026/12/08 服務條款 v1.7 §15，不向美國、英國、歐盟、阿聯酋與俄羅斯的居民或公民提供服務，請於註冊前自行確認符合當地法規與官方條款。'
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
  }
];
