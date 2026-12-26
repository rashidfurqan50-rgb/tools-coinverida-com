import React, { useEffect } from 'react';
import { Activity, ArrowRight } from 'lucide-react';

const email = 'rashidfurqan50@gmail.com';
const pages = {
  about: ['About Coinverida Tools', 'Coinverida Tools is an independent educational resource from the Coinverida publication brand. It offers simple cryptocurrency utilities, indicative market information and introductory guides to help visitors understand common crypto concepts.', [
    ['Our purpose', 'We aim to make cryptocurrency concepts easier to explore through clear explanations and practical tools. The site currently includes a market snapshot, conversion calculator, crypto basics and security guidance.'],
    ['Market information', 'Market prices are requested from the public CoinGecko API. Figures are indicative, may be delayed or incomplete, and are not exchange quotes or recommendations.'],
    ['Publisher identity', 'Coinverida is the public-facing publisher name and a publication brand; it is not a representation that a separately incorporated legal entity exists. Furqan is identified as the founder and editor of the main Coinverida publication.'],
    ['Editorial approach', 'We aim to use clear language, distinguish estimates from trade quotes, and avoid promises of returns or personalized recommendations.']
  ]],
  privacy: ['Privacy Policy', 'This policy describes information that may be processed when you use Coinverida Tools.', [
    ['Information you provide', 'The current website does not offer user accounts, newsletter registration or a message-submission form. If you email us, we receive the information in your message and use it to respond.'],
    ['Market data requests', 'When you use the market tracker, your browser sends a request to this website’s Cloudflare Pages Function. That function requests public price data from CoinGecko using a server-side API key stored as a Cloudflare secret. Your browser does not receive the API key and does not directly call CoinGecko through this feature. Cloudflare and CoinGecko may process technical request information, such as IP addresses and request metadata, under their respective privacy policies. The tool does not request wallet keys or exchange credentials.'],
    ['Hosting and technical data', 'The website is intended to use Cloudflare Pages. The hosting and security provider may process IP addresses and technical request data to deliver, protect and troubleshoot the website, subject to its own policies.'],
    ['Cookies, analytics and ads', 'The current site code does not intentionally set advertising cookies, run analytics tracking or include an active advertising-network integration. Cloudflare may use necessary technical mechanisms for hosting, security and service delivery. If analytics or advertising features are added, this policy must be reviewed and updated before activation.'],
    ['Sharing and retention', 'Coinverida does not sell personal information. Email correspondence is retained as reasonably needed to handle the inquiry and for applicable legal or security needs. Hosting-provider retention is governed by that provider’s policies.'],
    ['Your choices and contact', 'You may choose not to use the market-data feature or email us. For privacy questions about an email you sent, contact ' + email + '. Applicable rights depend on your location and relevant law.']
  ]],
  terms: ['Terms of Use', 'These terms apply to your use of the Coinverida Tools website.', [
    ['Informational use only', 'All content and tools are provided for general educational and informational purposes. Nothing is personalized financial, investment, trading, legal, accounting or tax advice, or an offer to buy or sell an asset.'],
    ['Market data and calculator', 'Prices and conversions are indicative estimates based on third-party data when requested. They may be delayed, rounded, incomplete or unavailable and may differ from exchange prices. Do not use them as trade-execution quotes or as the sole basis for a financial decision.'],
    ['Acceptable use', 'Do not misuse the website, interfere with its operation, attempt unauthorized access or use it in a way that violates applicable law or others’ rights.'],
    ['Third-party services', 'The site uses third-party services, including CoinGecko for market data, and may link to external websites. Those services are controlled by their providers and have their own terms and privacy policies.'],
    ['Availability', 'The website is provided on an “as is” and “as available” basis. To the extent permitted by law, Coinverida does not guarantee uninterrupted availability or that third-party data will be accurate or complete. Nothing excludes liability that cannot legally be excluded.'],
    ['Changes and contact', 'Terms may be updated as the website changes. Questions may be sent to ' + email + '.']
  ]],
  disclaimer: ['Financial Disclaimer', 'Please read this notice before relying on information or tools on this website.', [
    ['No financial advice', 'Coinverida Tools provides general educational information only. It does not provide personalized financial, investment, trading, legal or tax advice, or recommendations to buy, sell or hold cryptocurrency.'],
    ['Risk of loss', 'Cryptocurrency and digital assets are volatile and involve substantial risk, including the loss of some or all of the money invested. Security failures, scams, lost keys, platform insolvency, liquidity problems and regulatory changes create additional risks.'],
    ['No guarantee', 'Examples, calculations, market snapshots and educational explanations are not guarantees of accuracy or future performance. Past performance does not guarantee future results.'],
    ['Independent decisions', 'Check information against reliable sources and consider advice from qualified professionals who understand your circumstances before making financial, legal or tax decisions.']
  ]]
};

export default function ContentPage({ pageKey }) {
  const page = pages[pageKey];
  const seoDescriptions = {
    about: 'Learn about Coinverida Tools, its crypto utilities, educational resources and editorial approach.',
    contact: 'Contact Coinverida Tools for website feedback, questions, factual corrections or privacy inquiries.',
    privacy: 'Read how Coinverida Tools handles contact emails, market-data requests, hosting information and privacy choices.',
    terms: 'Review the terms for using Coinverida Tools, including market-data limitations and acceptable use.',
    disclaimer: 'Understand the financial risks and informational limitations of Coinverida Tools and its crypto calculator.'
  };
  useEffect(() => {
    document.title = (page ? page[0] : 'Contact') + ' | Coinverida Tools';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://tools.coinverida.com/' + (pageKey ? pageKey : ''));
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', seoDescriptions[pageKey] || 'Contact Coinverida Tools for help and website inquiries.');
    window.scrollTo(0, 0);
  }, [pageKey]);
  return <><header className="topbar"><a className="brand" href="/"><span className="brand-mark"><Activity size={21}/></span><span><b>COINVERIDA</b><small>CRYPTO TOOLS</small></span></a><a className="text-link" href="/">Home</a></header>
    <main className="content-page wrap"><a className="back-link" href="/">← Back to Coinverida Tools</a>
      {page ? <><div className="eyebrow blue">COINVERIDA TOOLS</div><h1>{page[0]}</h1><p className="page-intro">{page[1]}</p><p className="last-updated">Last reviewed: December 26, 2026</p><div className="policy-sections">{page[2].map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div></> :
      <><div className="eyebrow blue">GET IN TOUCH</div><h1>Contact Coinverida</h1><p className="page-intro">For questions about the tools, website feedback, factual corrections or privacy inquiries, email the publisher.</p><div className="contact-panel"><h2>Contact by email</h2><p>Please do not include passwords, private keys, seed phrases or sensitive financial account information.</p><a className="btn btn-orange" href={'mailto:' + email + '?subject=Coinverida%20Tools%20Inquiry'}>Email Coinverida <ArrowRight size={16}/></a><p className="contact-address">{email}</p></div></>}
    </main><footer className="footer"><div className="wrap"><div className="footer-top"><a className="brand footer-brand" href="/"><span className="brand-mark"><Activity size={21}/></span><span><b>COINVERIDA</b><small>CRYPTO TOOLS</small></span></a><p>Understand Crypto. Stay Ahead.</p></div><div className="footer-links"><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a></div><p className="disclaimer">Cryptocurrency is volatile and involves risk. Information is general and educational only, not financial advice.</p><div className="copyright">© {new Date().getFullYear()} COINVERIDA. All rights reserved.</div></div></footer></>;
}
