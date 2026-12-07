import { GuideCard } from '@/components/GuideCard';
import { PeerChains } from '@/components/PeerChains';
import { DEFAULT_TOKENS_BLOCKS } from '@/lib/blockchain';

export default function TokensPage() {
  return (
    <div className="container-fluid">
      <div className="fintech-page-header">
        <h1>Tokens</h1>
      </div>
      <GuideCard
        title="How Token Transfers Work"
        summary="Blocks can store structured financial transfers ($ Amount, From, and To) instead of plain text."
        trySteps={[
          'Change any transfer amount or name inside Peer A.',
          'Notice the block breaks immediately and its hash diverges from Peers B and C.',
        ]}
        takeaway="Distributed ledgers protect real financial records using the exact same hashing and consensus rules."
        compact
      />
      <PeerChains initialBlocks={DEFAULT_TOKENS_BLOCKS} />
    </div>
  );
}
