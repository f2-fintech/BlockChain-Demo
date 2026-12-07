import { Fragment } from 'react';
import { ChainRow } from '@/components/ChainRow';
import { DEFAULT_PEERS, type ChainBlockInput } from '@/lib/blockchain';

interface PeerChainsProps {
  initialBlocks?: ChainBlockInput[];
}

export function PeerChains({ initialBlocks }: PeerChainsProps) {
  return (
    <>
      {DEFAULT_PEERS.map((peer) => (
        <Fragment key={peer.chainId}>
          <h3 className="fintech-peer-heading">
            {peer.label}
          </h3>
          <ChainRow chainId={peer.chainId} initialBlocks={initialBlocks} />
        </Fragment>
      ))}
    </>
  );
}
