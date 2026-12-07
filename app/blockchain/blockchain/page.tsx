import { ChainRow } from '@/components/ChainRow';
import { GuideCard } from '@/components/GuideCard';

export default function BlockchainPage() {
  return (
    <div className="container-fluid">
      <div className="fintech-page-header">
        <h1>Blockchain</h1>
      </div>
      <GuideCard
        title="How Blocks Link Together"
        summary="Every block stores the previous block's hash (Prev). That cryptographic link locks history in order."
        trySteps={[
          'Edit Data in Block #2 and watch Blocks #2 through #5 all turn red.',
          'Re-mine Block #2, #3, #4, and #5 in order to make the chain valid again.',
        ]}
        takeaway="Changing older records is much harder because every later block must also be re-mined."
        compact
      />
      <ChainRow chainId={1} />
    </div>
  );
}
