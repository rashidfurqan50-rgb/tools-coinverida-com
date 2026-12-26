import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowRight, BookOpen, Calculator, CheckCircle2, ChevronDown, Coins, ExternalLink, Globe2, Menu, RefreshCw, ShieldCheck, Wallet, X } from 'lucide-react';
import './style.css';

const coins = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
  { id: 'solana', symbol: 'SOL', name: 'Solana' },
  { id: 'binancecoin', symbol: 'BNB', name: 'BNB' },
  { id: 'ripple', symbol: 'XRP', name: 'XRP' },
  { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin' }
];

function App() {
  const [market, setMarket] = useState([]);
  const [marketState, setMarketState] = useState('loading');
  const [updatedAt, setUpdatedAt] = useState(null);
  const [amount, setAmount] = useState('1');
  const [coinId, setCoinId] = useState('bitcoin');
  const [currency, setCurrency] = useState('usd');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeInfo, setActiveInfo] = useState('');

  async function loadMarket() {
    setMarketState('loading');
    try {
      const ids = coins.map(c => c.id).join(',');
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd,eur,pkr&include_24hr_change=true`);
      if (!res.ok) throw new Error('Market data is temporarily unavailable.');
      const data = await res.json();
      setMarket(coins.map(c => ({ ...c, usd: data[c.id]?.usd, change: data[c.id]?.usd_24h_change, eur: data[c.id]?.eur, pkr: data[c.id]?.pkr })).filter(c => Number.isFinite(c.usd)));
      setUpdatedAt(new Date());
      setMarketState('ready');
    } catch (e) { setMarketState('error'); }
  }
  useEffect(() => { loadMarket(); }, []);

  const selected = market.find(c => c.id === coinId);
  const converted = useMemo(() => {
    if (!selected || !Number.isFinite(Number(amount))) return null;
    return Number(amount) * (selected[currency] || 0);
  }, [selected, amount, currency]);
  const fmt = (v, c = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: c, maximumFractionDigits: v < 1 ? 6 : 2 }).format(v);

  const guides = [
    { title: 'Protect your wallet', desc: 'Use a unique password, enable two-factor authentication, and keep recovery phrases offline.', icon: Wallet },
    { title: 'Spot suspicious links', desc: 'Check website addresses carefully. Never share a seed phrase or private key with anyone.', icon: ShieldCheck },
    { title: 'Understand volatility', desc: 'Crypto prices can move sharply. Avoid decisions based only on hype or guaranteed-return claims.', icon: Activity }
  ];
  const basics = [
    ['Blockchain', 'A shared digital record that stores transactions across a network of computers.'],
    ['Wallet', 'A tool that helps you manage keys used to access and authorize transactions involving crypto assets.'],
    ['Stablecoin', 'A crypto asset designed to track the value of another asset, often a currency. It can still carry issuer and market risks.']
  ];

  return <>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark"><Activity size={21}/></span><span><b>COINVERIDA</b><small>CRYPTO TOOLS</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}><a href="#tools" onClick={() => setMenuOpen(false)}>Tools</a><a href="#market" onClick={() => setMenuOpen(false)}>Market</a><a href="#learn" onClick={() => setMenuOpen(false)}>Learn</a><a href="#safety" onClick={() => setMenuOpen(false)}>Safety</a><a className="nav-cta" href="#about" onClick={() => setMenuOpen(false)}>About us <ArrowRight size={15}/></a></nav>
    </header>

    <main id="home">
      <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><span className="pulse"/> YOUR CRYPTO COMPANION</div><h1>Understand Crypto.<br/><em>Stay Ahead.</em></h1><p>Simple tools and clear information to help you explore cryptocurrency with more confidence.</p><div className="hero-actions"><a className="btn btn-orange" href="#tools">Explore tools <ArrowRight size={17}/></a><a className="text-link" href="#market">View market <ChevronDown size={16}/></a></div><div className="hero-note"><CheckCircle2 size={16}/> Free tools · Clear explanations · No account needed</div></div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="coin coin-main">₿</div><div className="coin coin-small coin-eth">◆</div><div className="coin coin-small coin-dot">$</div><div className="art-card"><span>CRYPTO MADE SIMPLE</span><b>Explore. Learn.<br/>Make informed choices.</b><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/></div></div></div>
      </section>

      <section className="wrap section" id="tools"><div className="section-head"><div><div className="eyebrow blue">START EXPLORING</div><h2>Useful tools, <em>made simple.</em></h2></div><p>Quick utilities and practical resources, all in one place.</p></div>
        <div className="tool-grid"><a className="tool-card blue-card" href="#market"><span className="tool-icon"><Activity/></span><span className="tool-title">Market tracker</span><span className="tool-desc">Explore indicative crypto prices and daily market movement.</span><span className="card-arrow"><ArrowRight/></span></a>
          <a className="tool-card orange-card" href="#calculator"><span className="tool-icon"><Calculator/></span><span className="tool-title">Crypto calculator</span><span className="tool-desc">Estimate the value of a crypto amount in common currencies.</span><span className="card-arrow"><ArrowRight/></span></a>
          <a className="tool-card orange-card" href="#learn"><span className="tool-icon"><BookOpen/></span><span className="tool-title">Crypto basics</span><span className="tool-desc">Understand common terms and concepts in plain English.</span><span className="card-arrow"><ArrowRight/></span></a>
          <a className="tool-card blue-card" href="#safety"><span className="tool-icon"><ShieldCheck/></span><span className="tool-title">Safety guide</span><span className="tool-desc">Learn practical steps to protect accounts and avoid scams.</span><span className="card-arrow"><ArrowRight/></span></a></div>
      </section>

      <section className="market-section" id="market"><div className="wrap section"><div className="section-head"><div><div className="eyebrow blue">MARKET SNAPSHOT</div><h2>Crypto market <em>at a glance.</em></h2></div><button className="refresh" onClick={loadMarket}><RefreshCw size={16}/> Refresh</button></div>
        <div className="market-meta"><span>Indicative prices in USD</span><span>{updatedAt ? `Updated ${updatedAt.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}` : 'Connecting to market data…'}</span></div>
        {marketState === 'loading' && <div className="notice"><RefreshCw className="spin" size={18}/> Loading market information…</div>}
        {marketState === 'error' && <div className="notice error">Live data is temporarily unavailable. Please try again shortly. Market data is provided by CoinGecko.</div>}
        {marketState === 'ready' && <div className="market-grid">{market.map(c => <div className="market-card" key={c.id}><div className="coin-label"><span className="coin-avatar">{c.symbol.slice(0,1)}</span><span><b>{c.name}</b><small>{c.symbol}</small></span></div><strong>{fmt(c.usd)}</strong><span className={c.change >= 0 ? 'change up' : 'change down'}>{Number(c.change || 0).toFixed(2)}% <small>24h</small></span></div>)}</div>}
        <p className="source-note">Market information is indicative, may be delayed, and is not investment advice. Data source: <a href="https://www.coingecko.com/en/api" target="_blank" rel="noreferrer">CoinGecko API <ExternalLink size={12}/></a>.</p>
      </div></section>

      <section className="wrap section" id="calculator"><div className="calculator-panel"><div className="calc-intro"><div className="eyebrow">QUICK CONVERTER</div><h2>Crypto calculator</h2><p>Estimate a conversion using the latest available market snapshot. This is for information only, not a trade quote.</p><div className="calc-decoration"><Coins size={72}/></div></div><div className="calc-form"><label>Cryptocurrency<select value={coinId} onChange={e => setCoinId(e.target.value)}>{coins.map(c => <option value={c.id} key={c.id}>{c.name} ({c.symbol})</option>)}</select></label><label>Amount<input type="number" min="0" step="any" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount"/></label><label>Convert to<select value={currency} onChange={e => setCurrency(e.target.value)}><option value="usd">US Dollar (USD)</option><option value="eur">Euro (EUR)</option><option value="pkr">Pakistani Rupee (PKR)</option></select></label><div className="result-box"><span>Estimated value</span><strong>{converted === null ? 'Market data unavailable' : new Intl.NumberFormat('en-US', {style:'currency',currency:currency.toUpperCase(),maximumFractionDigits:2}).format(converted)}</strong><small>Based on latest successfully loaded price.</small></div></div></div></section>

      <section className="wrap section split-section" id="learn"><div><div className="eyebrow blue">LEARN THE LANGUAGE</div><h2>Crypto basics, <em>without the jargon.</em></h2><p className="section-copy">A few useful concepts to help you understand common cryptocurrency conversations.</p></div><div className="info-list">{basics.map(([title, desc], i) => <article className="info-row" key={title}><span className="info-number">0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></section>

      <section className="safety-section" id="safety"><div className="wrap section"><div className="section-head"><div><div className="eyebrow blue">STAY ALERT</div><h2>Keep your crypto <em>safer.</em></h2></div><p>Simple habits can reduce common security risks.</p></div><div className="safety-grid">{guides.map(({title, desc, icon: Icon}) => <article className="safety-card" key={title}><span className="safety-icon"><Icon/></span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

      <section className="wrap section about-section" id="about"><div className="about-icon"><Globe2 size={28}/></div><div><div className="eyebrow blue">ABOUT COINVERIDA</div><h2>Crypto information <em>for everyone.</em></h2><p>Coinverida Tools is an independent educational resource offering simple cryptocurrency utilities and general information. We aim to make common concepts easier to explore. We do not provide personalized investment, legal, or tax advice.</p></div></section>
    </main>

    <footer className="footer"><div className="wrap"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Activity size={21}/></span><span><b>COINVERIDA</b><small>CRYPTO TOOLS</small></span></a><p>Understand Crypto. Stay Ahead.</p></div><div className="footer-links"><button onClick={() => setActiveInfo('About')}>About</button><button onClick={() => setActiveInfo('Contact')}>Contact</button><button onClick={() => setActiveInfo('Privacy Policy')}>Privacy</button><button onClick={() => setActiveInfo('Terms of Use')}>Terms</button><button onClick={() => setActiveInfo('Disclaimer')}>Disclaimer</button></div><p className="disclaimer">Cryptocurrency is volatile and involves risk. Information on this website is general and educational only. Always do your own research and consider seeking independent professional advice.</p><div className="copyright">© {new Date().getFullYear()} COINVERIDA. All rights reserved.</div></div></footer>
    {activeInfo && <div className="modal-backdrop" onClick={() => setActiveInfo('')}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveInfo('')}><X/></button><h2>{activeInfo}</h2>{activeInfo === 'Contact' ? <p>For questions about this website, contact the site publisher at <strong>[Add your official contact email before launch]</strong>.</p> : activeInfo === 'Privacy Policy' ? <p>This site uses essential technical features and may request public market data from CoinGecko. Before launch, the publisher must add complete details about hosting logs, analytics, cookies, advertising partners, data retention, and contact information. Do not publish this placeholder as a final legal policy.</p> : activeInfo === 'Terms of Use' ? <p>Use this website for lawful, personal informational purposes. Market data may be delayed or unavailable. The publisher should complete jurisdiction, liability, third-party services and dispute terms before launch.</p> : activeInfo === 'Disclaimer' ? <p>All content is general educational information, not financial, investment, legal, or tax advice. Crypto assets are volatile and you may lose some or all of your money. No return is promised or guaranteed.</p> : <p>Coinverida Tools is an independent educational resource for general cryptocurrency information and simple utilities.</p>}<span className="modal-warning">Draft content — publisher details and legal review are required before launch.</span></div></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);