import { ChainRow } from '@/components/ChainRow';
import { GuideCard } from '@/components/GuideCard';
import { StepNav } from '@/components/StepNav';

export default function BlockchainPage() {
  return (
    <div className="container-fluid">
      <div className="fintech-page-header">
        <div className="fintech-step-tag">Step 3 of 5 &middot; Immutability</div>
        <h1>Blockchain</h1>
        <p className="fintech-page-subtitle">
          Each block stores the previous block&apos;s hash (<code>Prev</code>). Editing one block breaks every block after it.
        </p>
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
      <StepNav
        stepNumber={3}
        prev={{ href: '/blockchain/block', label: 'Block Mining' }}
        next={{ href: '/blockchain/distributed', label: 'Distributed' }}
      />
    </div>
  );
}
