import { GuideCard } from '@/components/GuideCard';
import { PeerChains } from '@/components/PeerChains';
import { StepNav } from '@/components/StepNav';

export default function DistributedPage() {
  return (
    <div className="container-fluid">
      <div className="fintech-page-header">
        <div className="fintech-step-tag">Step 4 of 5 &middot; Consensus</div>
        <h1>Distributed Blockchain</h1>
        <p className="fintech-page-subtitle">
          Peers A, B, and C each hold an independent copy of the ledger. If one peer tampers with data, the network spots the mismatch.
        </p>
      </div>
      <GuideCard
        title="How Consensus Works"
        summary="Instead of one central server, multiple peers (Peer A, B, C) each keep a full copy of the blockchain."
        trySteps={[
          'Edit a block in Peer A and re-mine Peer A so it turns valid again.',
          'Check the Network Consensus bar above — Peer A’s final hash no longer matches Peer B and Peer C.',
        ]}
        takeaway="The majority network immediately spots a single tampered peer because its hashes disagree."
        compact
      />
      <PeerChains />
      <StepNav
        stepNumber={4}
        prev={{ href: '/blockchain/blockchain', label: 'Blockchain' }}
        next={{ href: '/blockchain/tokens', label: 'Tokens' }}
      />
    </div>
  );
}
