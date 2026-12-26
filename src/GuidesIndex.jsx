import React, { useEffect } from 'react';
import { Activity, ArrowRight } from 'lucide-react';

const guides = [
  { slug: 'blockchain-basics', title: 'Blockchain Basics', desc: 'Learn how blocks, transactions and network verification work.' },
  { slug: 'wallets-and-keys', title: 'Wallets and Private Keys', desc: 'Understand public addresses, private keys and recovery phrases.' },
  { slug: 'hot-vs-cold-wallets', title: 'Hot Wallets vs Cold Wallets', desc: 'Compare convenience, connectivity and key security.' },
  { slug: 'market-cap-and-volume', title: 'Market Cap vs Trading Volume', desc: 'Understand two common crypto market measurements.' },
  { slug: 'stablecoins-explained', title: 'Stablecoins Explained', desc: 'Explore pegs, reserves, redemption and stablecoin risks.' },
  { slug: 'crypto-scam-warning-signs', title: 'Recognize Crypto Scams', desc: 'Spot impersonation, phishing and unrealistic return promises.' }
];

export default function GuidesIndex() {
  useEffect(() => {
    document.title = 'Crypto Guides | Coinverida Tools';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://tools.coinverida.com/guides');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Explore practical educational guides about blockchain, crypto wallets, market metrics, stablecoins and scam awareness.');
    window.scrollTo(0, 0);
  }, []);

  return <>
    <header className="topbar">
      <a className="brand" href="/"><span className="brand-mark"><Activity size={21}/></span><span><b>COINVERIDA</b><small>CRYPTO TOOLS</small></span></a>
      <a className="text-link" href="/">Home</a>
    </header>
    <main className="content-page wrap">
      <a className="back-link" href="/">← Back to Coinverida Tools</a>
      <div className="eyebrow blue">COINVERIDA LEARNING CENTER</div>
      <h1>Explore all crypto guides</h1>
      <p className="page-intro">Clear, practical explanations to help you understand cryptocurrency concepts, tools and common risks.</p>
      <div className="guide-link-grid">
        {guides.map(guide => <a key={guide.slug} href={'/guides/' + guide.slug}><span><strong>{guide.title}</strong><br/>{guide.desc}</span><ArrowRight size={16}/></a>)}
      </div>
      <p className="disclaimer">These guides are for general educational purposes only and are not financial, investment, legal or tax advice.</p>
    </main>
    <footer className="footer"><div className="wrap"><div className="footer-links"><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a></div><p className="copyright">© {new Date().getFullYear()} COINVERIDA. All rights reserved.</p></div></footer>
  </>;
}
