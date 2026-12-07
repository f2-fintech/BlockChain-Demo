import { GuideCard } from '@/components/GuideCard';
import { PeerChains } from '@/components/PeerChains';

export default function DistributedPage() {
  return (
    <div className="container-fluid">
      <div className="fintech-page-header">
        <h1>Distributed Blockchain</h1>
      </div>
      <GuideCard
        title="How Consensus Works"
        summary="Instead of one central server, multiple peers (Peer A, B, C) each keep a full copy of the blockchain."
        trySteps={[
          'Edit a block in Peer A and re-mine Peer A so it turns valid again.',
          'Compare Peer A’s last Hash with Peer B and Peer C — they no longer match.',
        ]}
        takeaway="The majority network immediately spots a single tampered peer because its hashes disagree."
        compact
      />
      <PeerChains />
    </div>
  );
}
