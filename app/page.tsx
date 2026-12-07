import Link from 'next/link';

const MODULES = [
  {
    step: '01 · Cryptography',
    title: 'SHA-256 Hash',
    description: 'Live digital fingerprinting showing instant avalanche changes for any financial or ledger payload.',
    href: '/blockchain/hash',
  },
  {
    step: '02 · Proof of Work',
    title: 'Block Mining',
    description: 'Explore nonce discovery, difficulty targets, and cryptographic block sealing in real time.',
    href: '/blockchain/block',
  },
  {
    step: '03 · Immutability',
    title: 'Blockchain Ledger',
    description: 'See how chaining previous block hashes prevents silent tampering across historical records.',
    href: '/blockchain/blockchain',
  },
  {
    step: '04 · Consensus',
    title: 'Distributed Network',
    description: 'Compare multiple independent peer ledgers (Peer A, B, C) to verify network-wide consensus.',
    href: '/blockchain/distributed',
  },
  {
    step: '05 · Value Transfer',
    title: 'Tokens & Transactions',
    description: 'Inspect structured peer-to-peer token transfers secured inside distributed blockchains.',
    href: '/blockchain/tokens',
  },
];

const BENEFITS = [
  {
    title: 'Tamper-Proof Records',
    description: 'Once data is hashed and mined into a chain, even a 1-character edit is immediately flagged.',
  },
  {
    title: 'Shared Verification',
    description: 'Multiple nodes hold identical ledgers so no single party can silently alter transaction history.',
  },
  {
    title: 'Learn by Experimenting',
    description: 'Every module lets beginners edit values, break hashes, and re-mine blocks live in the browser.',
  },
];

export default function HomePage() {
  return (
    <div className="container">
      <section className="fintech-hero">
        <div className="fintech-hero-content">
          <h1>Learn &amp; Experience Blockchain with FINTECH</h1>
          <p>
            New to blockchain? Explore how digital fingerprints, mining, immutable chains, and
            peer-to-peer token transfers actually work — hands-on in your browser.
          </p>
          <Link className="fintech-hero-cta" href="/blockchain/hash">
            Start Step 1: SHA-256 Hash &rarr;
          </Link>
        </div>
        <div className="fintech-hero-logo-box">
          <img src="/images/fintech-logo.png" alt="FINTECH" />
        </div>
      </section>

      <h2 className="fintech-section-title">Interactive Learning Path</h2>
      <p className="fintech-section-subtitle">
        Follow steps 01 to 05 in order — each module includes a quick beginner guide on the side.
      </p>

      <div className="row">
        {MODULES.map((mod) => (
          <div className="col-sm-6 col-md-4" key={mod.href}>
            <Link className="fintech-feature-card" href={mod.href}>
              <span className="fintech-feature-step">{mod.step}</span>
              <h3>{mod.title}</h3>
              <p>{mod.description}</p>
            </Link>
          </div>
        ))}
      </div>

      <h2 className="fintech-section-title">Why Blockchain Matters</h2>
      <p className="fintech-section-subtitle">
        Key concepts made simple for first-time learners and businesses.
      </p>

      <div className="row">
        {BENEFITS.map((item) => (
          <div className="col-sm-4" key={item.title}>
            <div className="fintech-info-card">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="fintech-ad-banner">
        <div>
          <h3>Powered by FINTECH</h3>
          <p>
            Building secure digital finance &amp; transparent ledger technology. Try the live
            sandbox now.
          </p>
        </div>
        <Link className="btn btn-primary" href="/blockchain/tokens">
          Explore Token Ledger &rarr;
        </Link>
      </section>
    </div>
  );
}
