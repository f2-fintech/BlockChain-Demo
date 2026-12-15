'use client';

import { Fragment, useCallback, useState } from 'react';
import { ChainRow, type ChainSummary } from '@/components/ChainRow';
import { computeChain, DEFAULT_CHAIN_BLOCKS, DEFAULT_PEERS, type ChainBlockInput } from '@/lib/blockchain';

interface PeerChainsProps {
  initialBlocks?: ChainBlockInput[];
}

export function PeerChains({ initialBlocks }: PeerChainsProps) {
  const [summaries, setSummaries] = useState<Record<number, ChainSummary>>(() => {
    const base = computeChain(initialBlocks ?? DEFAULT_CHAIN_BLOCKS);
    const lastHash = base[base.length - 1]?.hash ?? '';
    const initial: Record<number, ChainSummary> = {};
    for (const peer of DEFAULT_PEERS) {
      initial[peer.chainId] = { allValid: true, firstInvalidBlock: null, lastHash };
    }
    return initial;
  });

  const handleSummaryChange = useCallback((chainId: number, summary: ChainSummary) => {
    setSummaries((prev) => {
      const curr = prev[chainId];
      if (
        curr &&
        curr.allValid === summary.allValid &&
        curr.firstInvalidBlock === summary.firstInvalidBlock &&
        curr.lastHash === summary.lastHash
      ) {
        return prev;
      }
      return { ...prev, [chainId]: summary };
    });
  }, []);

  const list = DEFAULT_PEERS.map((p) => summaries[p.chainId]);
  const allPeersValid = list.every((s) => s?.allValid);
  const uniqueHashes = new Set(list.map((s) => s?.lastHash));
  const consensusReached = allPeersValid && uniqueHashes.size === 1;

  return (
    <>
      <div className={`fintech-consensus-bar ${consensusReached ? 'is-ok' : 'is-mismatch'}`}>
        <strong>{consensusReached ? 'Network Consensus: Matched' : 'Network Consensus: Mismatch Detected'}</strong>
        <span>
          {consensusReached
            ? 'All 3 peers hold valid chains with the exact same final Block #5 hash.'
            : 'One or more peers have broken blocks or a different final hash — the network rejects tampering.'}
        </span>
      </div>

      {DEFAULT_PEERS.map((peer) => (
        <Fragment key={peer.chainId}>
          <h3 className="fintech-peer-heading">{peer.label}</h3>
          <ChainRow
            chainId={peer.chainId}
            initialBlocks={initialBlocks}
            onSummaryChange={handleSummaryChange}
          />
        </Fragment>
      ))}
    </>
  );
}
