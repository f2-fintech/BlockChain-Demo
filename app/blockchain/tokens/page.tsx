import { GuideCard } from '@/components/GuideCard';
import { PeerChains } from '@/components/PeerChains';
import { StepNav } from '@/components/StepNav';
import { DEFAULT_TOKENS_BLOCKS } from '@/lib/blockchain';

export default function TokensPage() {
  return (
    <div className="container-fluid">
      <div className="fintech-page-header">
        <div className="fintech-step-tag">Step 5 of 5 &middot; Value Transfer</div>
        <h1>Tokens</h1>
        <p className="fintech-page-subtitle">
          Instead of plain text, blocks store structured token transfers (<code>$ Amount</code>, <code>From</code>, and <code>To</code>) verified across peers.
        </p>
      </div>
      <GuideCard
        title="How Token Transfers Work"
        summary="Blocks can store structured financial transfers ($ Amount, From, and To) instead of plain text."
        trySteps={[
          'Change any transfer amount or name inside Peer A.',
          'Notice the block breaks immediately and the Consensus bar flags a mismatch against Peers B and C.',
        ]}
        takeaway="Distributed ledgers protect real financial records using the exact same hashing and consensus rules."
        compact
      />
      <PeerChains initialBlocks={DEFAULT_TOKENS_BLOCKS} />
      <StepNav
        stepNumber={5}
        prev={{ href: '/blockchain/distributed', label: 'Distributed' }}
      />
    </div>
  );
}
