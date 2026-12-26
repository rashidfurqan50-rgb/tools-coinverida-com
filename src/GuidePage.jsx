import React, { useEffect } from 'react';
import { Activity } from 'lucide-react';

const guides = {
  'blockchain-basics': {
    title: 'Blockchain Basics: How a Public Ledger Works',
    intro: 'A practical introduction to blocks, transactions, network verification and why a blockchain is different from a normal database.',
    sections: [
      ['What is a blockchain?', 'A blockchain is a database shared across a network of computers. Information is grouped into batches called blocks. Each accepted block refers cryptographically to the block before it, creating an ordered history. In a public blockchain, many independent computers keep and verify copies of that history.'],
      ['How a transaction moves', 'A wallet prepares a transaction and uses a private key to create a digital signature. The transaction is shared with the network. Nodes check whether it follows the network rules, including whether the sender is authorized and whether the same funds have already been spent. Valid transactions may be collected into a block.'],
      ['Why blocks are linked', 'Each block includes a cryptographic reference to its predecessor. Changing old data would change that block’s reference and conflict with later blocks. The network’s consensus rules and distributed validation make unnoticed rewriting difficult, though security depends on the design and participation of the particular network.'],
      ['Blockchain is not automatically private', 'Many public chains expose transaction details and addresses for anyone to inspect. An address is not necessarily a person’s real-world identity, but transaction patterns can sometimes be linked to people. Do not assume public-chain activity is confidential.'],
      ['What to remember', 'A blockchain can provide a shared, verifiable transaction history without one central record keeper. It does not guarantee that an application, token, exchange, smart contract or wallet is safe. Evaluate each service separately.']
    ],
    sources: [['Bitcoin.org: How Bitcoin works', 'https://bitcoin.org/en/how-it-works'], ['Bitcoin Developer Guide: Block chain', 'https://developer.bitcoin.org/devguide/block_chain.html']]
  },
  'wallets-and-keys': {
    title: 'Crypto Wallets, Public Addresses and Private Keys',
    intro: 'Understand what a crypto wallet actually stores, how addresses work and why control of private keys matters.',
    sections: [
      ['A wallet does not usually hold coins like a physical purse', 'A crypto wallet manages the cryptographic keys used to access and authorize transactions. The blockchain records the assets and transaction history. A wallet reads that public information and helps you create a valid transaction.'],
      ['Public address versus private key', 'A public address is a destination you can share to receive an asset on a compatible network. A private key is secret information that authorizes spending. Sharing a receiving address is not the same as sharing the private key. Anyone who obtains the private key or a recovery phrase controlling it may be able to move the assets.'],
      ['What is a recovery or seed phrase?', 'Some wallets generate a recovery phrase that can restore access to the wallet. Treat it as a master secret. Anyone asking you to type it into a website, send it in a message or disclose it to “support” should be treated as suspicious. Legitimate support should not need your recovery phrase.'],
      ['Backups and device security', 'Use the wallet provider’s official setup instructions. Keep recovery material offline in a secure place, protect devices with strong screen locks and updates, and consider a second secure backup against loss or damage. Never store a recovery phrase in a public cloud note or screenshot.'],
      ['Before sending funds', 'Confirm the asset and network, check the full destination address, understand fees and consider a small test transfer when appropriate. Crypto transfers are often difficult or impossible to reverse.']
    ],
    sources: [['Bitcoin.org: Securing your wallet', 'https://bitcoin.org/en/secure-your-wallet'], ['Ethereum.org: Wallets', 'https://ethereum.org/en/wallets/']]
  },
  'hot-vs-cold-wallets': {
    title: 'Hot Wallets vs Cold Wallets: Key Differences',
    intro: 'Learn how internet connectivity changes wallet convenience and security, and what trade-offs to consider.',
    sections: [
      ['What is a hot wallet?', 'A hot wallet is connected to the internet or used on an internet-connected device. Browser, mobile and desktop wallets are common examples. They can be convenient for frequent transactions and interacting with decentralized applications, but the device, browser, extensions and online habits create additional attack surfaces.'],
      ['What is a cold wallet?', 'Cold storage keeps the private keys offline when they are not being used. Hardware wallets are a common approach: transaction details can be prepared on a connected device while signing happens on the hardware device. Cold storage can reduce some online risks, but it does not remove the need to protect recovery phrases and verify transaction details.'],
      ['There is no universal best choice', 'A small amount used regularly may be kept in a convenient wallet, while longer-term holdings may call for stronger offline key protection. The right setup depends on the value at risk, how often you transact, your ability to maintain backups and your tolerance for operational complexity.'],
      ['Common mistakes', 'Buying devices from untrusted sellers, ignoring firmware updates, approving transactions without checking the device screen, entering recovery phrases into websites, and keeping no tested backup can undermine a cold-storage setup.'],
      ['A sensible checklist', 'Obtain wallet software or hardware from the official provider, verify addresses on the signing device, protect the recovery phrase offline, test recovery procedures safely, and never share secrets with anyone.']
    ],
    sources: [['Ethereum.org: Wallets', 'https://ethereum.org/en/wallets/'], ['Bitcoin.org: Securing your wallet', 'https://bitcoin.org/en/secure-your-wallet']]
  },
  'market-cap-and-volume': {
    title: 'Crypto Market Cap vs Trading Volume',
    intro: 'Two commonly quoted crypto metrics answer different questions. Learn the formulas, limits and ways to read them together.',
    sections: [
      ['Market capitalization', 'A crypto asset’s market capitalization is generally calculated as current price multiplied by circulating supply. For example, if a token trades at $2 and 10 million units are circulating, its market cap is $20 million. The figure changes when price or circulating supply changes.'],
      ['What market cap does not mean', 'Market cap is not the amount of cash invested in a project, a measure of money available to sell, or proof that a project is valuable. It is a valuation estimate based on the current market price and the circulating supply figure used by the data provider. Supply estimates can differ.'],
      ['Trading volume', 'Trading volume measures the value or quantity traded over a stated period, often 24 hours. It gives context about reported trading activity. Always check which exchanges, pairs, assets and time period a provider includes. Reported volume is not a guarantee that a trade of any size can execute at the displayed price.'],
      ['Read the metrics together', 'Market cap describes approximate scale; volume describes activity during a period. A large market cap with low volume may have different liquidity characteristics from an asset with substantial volume. Neither metric alone predicts future price movement or eliminates manipulation risk.'],
      ['A practical example', 'Suppose Token A has a $500 million market cap and $8 million in reported 24-hour volume, while Token B has a $100 million market cap and $30 million in reported volume. Token B has higher reported activity relative to its market cap, but you would still need to examine exchange quality, order-book depth, spreads and data methodology.']
    ],
    sources: [['CoinGecko: What is crypto market cap?', 'https://www.coingecko.com/learn/what-is-market-cap-in-crypto'], ['CoinGecko: Methodology', 'https://www.coingecko.com/en/methodology']]
  },
  'stablecoins-explained': {
    title: 'Stablecoins Explained: Pegs, Reserves and Risks',
    intro: 'Stablecoins are designed to track another asset, often a currency. “Stable” describes the target, not a guarantee.',
    sections: [
      ['What is a stablecoin?', 'A stablecoin is a digital token designed to maintain a relatively stable value against a reference asset such as the US dollar. Different designs use different mechanisms, including reserve assets, crypto collateral or algorithmic arrangements. Their structures and risks are not interchangeable.'],
      ['How a peg may be supported', 'Some issuers state that tokens are backed by reserves such as cash, short-term government securities or other assets. Other systems rely on collateral posted on-chain and liquidation rules. A market price can still move away from its target if confidence, liquidity, redemption access or the mechanism is disrupted.'],
      ['Questions to ask about reserves', 'Look for clear information about the issuer, reserve composition, custody, independent attestations or audits, redemption terms, legal rights and the frequency of reporting. A marketing statement that a token is “fully backed” is not a substitute for understanding what backing means and who can redeem.'],
      ['Important risks', 'Risks can include reserve quality, issuer or custodian failure, banking access, smart-contract vulnerabilities, blockchain outages, liquidity stress, regulatory changes and loss of the peg. Holding a dollar-pegged token is not identical to holding an insured bank deposit or physical dollars.'],
      ['Before using one', 'Read the issuer’s current disclosures and redemption terms, verify the token contract and network, and consider whether you can tolerate a loss or temporary inability to redeem. Do not rely on a peg as a guarantee.']
    ],
    sources: [['BIS: The design of digital money and stablecoins', 'https://www.bis.org/topics/fsi.htm'], ['Financial Stability Board: High-level recommendations for global stablecoin arrangements', 'https://www.fsb.org/2023/07/high-level-recommendations-for-the-regulation-supervision-and-oversight-of-global-stablecoin-arrangements-final-report/']]
  },
  'crypto-scam-warning-signs': {
    title: 'How to Recognize Common Crypto Scams',
    intro: 'Learn warning signs of impersonation, fake investment promises, phishing and requests for wallet recovery information.',
    sections: [
      ['Guaranteed returns are a warning sign', 'Be skeptical of claims that crypto profits are guaranteed, risk-free or unusually high. Scammers may use urgency, fake testimonials, fabricated dashboards or pressure to deposit more money before a supposed withdrawal.'],
      ['Impersonation and fake support', 'Fraudsters may pretend to be an exchange, wallet provider, public figure, regulator or someone you know. They may contact you unexpectedly and ask you to move funds, install remote-access software or reveal a password or recovery phrase. Contact an organization through its independently verified official website instead.'],
      ['Phishing links and fake apps', 'Check domain names carefully and avoid links in unsolicited messages. Search for the provider’s official site independently, verify app publishers and do not install unknown files or browser extensions. A familiar logo or professional-looking page does not prove legitimacy.'],
      ['Never disclose wallet secrets', 'Do not share a private key, seed phrase, one-time code or password. Do not enter a recovery phrase into a website reached through a message or advertisement. A stranger cannot safely “validate” your wallet by taking control of it.'],
      ['If you think you have been targeted', 'Stop communicating, do not send more money to “unlock” a withdrawal, preserve messages and transaction records, secure any accounts that may be exposed, and contact the relevant platform through its official channels. Report the incident to the appropriate consumer-protection or law-enforcement authority in your jurisdiction.']
    ],
    sources: [['FTC: What to know about cryptocurrency scams', 'https://consumer.ftc.gov/articles/what-know-about-cryptocurrency-and-scams'], ['CISA: Recognize and report phishing', 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing']]
  }
};

export default function GuidePage({ slug }) {
  const guide = guides[slug];
  useEffect(() => {
    document.title = guide ? guide.title + ' | Coinverida Tools' : 'Crypto Guide | Coinverida Tools';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://tools.coinverida.com/guides/' + slug);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', guide ? guide.intro : 'Educational cryptocurrency guides from Coinverida Tools.');
    window.scrollTo(0, 0);
  }, [slug, guide]);
  if (!guide) return <main className="content-page wrap"><h1>Guide not found</h1><a href="/">Return home</a></main>;
  return <><header className="topbar"><a className="brand" href="/"><span className="brand-mark"><Activity size={21}/></span><span><b>COINVERIDA</b><small>CRYPTO TOOLS</small></span></a><a className="text-link" href="/#learn">All guides</a></header>
    <main className="content-page wrap"><a className="back-link" href="/#learn">← Back to Coinverida Tools</a><div className="eyebrow blue">COINVERIDA LEARNING CENTER</div><h1>{guide.title}</h1><p className="page-intro">{guide.intro}</p><p className="last-updated">Published: December 26, 2026 · Educational content · Reviewed against the sources below</p><div className="policy-sections">{guide.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}</div><section className="policy-sections"><h2>Sources and further reading</h2>{guide.sources.map(([label, url]) => <p key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></p>)}</section><p className="disclaimer">This guide is for general educational purposes only. It is not financial, investment, legal or tax advice. Crypto assets involve risk, including possible loss of funds.</p><p><a className="btn btn-orange" href="/#tools">Explore Coinverida tools</a></p></main><footer className="footer"><div className="wrap"><div className="footer-links"><a href="/about">About</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclaimer">Disclaimer</a></div><p className="copyright">© {new Date().getFullYear()} COINVERIDA. All rights reserved.</p></div></footer></>;
}
