'use client';

import { useState } from 'react';
import {
  cloneChainBlocks,
  computeChain,
  DEFAULT_CHAIN_BLOCKS,
  mineBlock,
  type ChainBlockInput,
  type TransactionItem,
} from '@/lib/blockchain';

interface ChainRowProps {
  chainId: number;
  initialBlocks?: ChainBlockInput[];
}

export function ChainRow({ chainId, initialBlocks = DEFAULT_CHAIN_BLOCKS }: ChainRowProps) {
  const [blocks, setBlocks] = useState<ChainBlockInput[]>(() => cloneChainBlocks(initialBlocks));
  const [miningIndex, setMiningIndex] = useState<number | null>(null);

  const computed = computeChain(blocks);

  function updateField(index: number, field: 'number' | 'nonce' | 'data', value: string) {
    setBlocks((prev) =>
      prev.map((block, i) => (i === index ? { ...block, [field]: value } : block)),
    );
  }

  function updateTxField(
    blockIndex: number,
    txIndex: number,
    field: keyof TransactionItem,
    value: string,
  ) {
    setBlocks((prev) =>
      prev.map((block, i) => {
        if (i !== blockIndex || !block.txs) return block;
        return {
          ...block,
          txs: block.txs.map((tx, ti) => (ti === txIndex ? { ...tx, [field]: value } : tx)),
        };
      }),
    );
  }

  function handleMine(index: number) {
    if (miningIndex !== null) return;
    setMiningIndex(index);
    const target = computed[index];
    setTimeout(() => {
      const result = mineBlock(target.number, target.data, target.previous, target.txs);
      setBlocks((prev) =>
        prev.map((block, i) => (i === index ? { ...block, nonce: result.nonce } : block)),
      );
      setMiningIndex(null);
    }, 150);
  }

  return (
    <div className="row row-horizon">
      {computed.map((block, idx) => {
        const blockNum = idx + 1;
        const prefix = `block${blockNum}chain${chainId}`;
        const isMining = miningIndex === idx;

        return (
          <div className="col-xs-7" key={prefix}>
            <div
              className={`well ${block.valid ? 'well-success' : 'well-error'}`}
              id={`${prefix}well`}
            >
              <form className="form-horizontal" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label className="col-sm-2 control-label" htmlFor={`${prefix}number`}>
                    Block:
                  </label>
                  <div className="col-sm-10">
                    <div className="input-group">
                      <span className="input-group-addon">#</span>
                      <input
                        className="form-control"
                        id={`${prefix}number`}
                        type="number"
                        value={block.number}
                        onChange={(e) => updateField(idx, 'number', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="col-sm-2 control-label" htmlFor={`${prefix}nonce`}>
                    Nonce:
                  </label>
                  <div className="col-sm-10">
                    <input
                      className="form-control"
                      id={`${prefix}nonce`}
                      type="text"
                      value={block.nonce}
                      onChange={(e) => updateField(idx, 'nonce', e.target.value)}
                    />
                  </div>
                </div>

                {block.txs ? (
                  <div className="form-group">
                    <label className="col-sm-2 control-label">Tx:</label>
                    <div className="col-sm-10">
                      {block.txs.map((tx, txIdx) => (
                        <div className="input-group" key={txIdx}>
                          <div className="input-group-addon">$</div>
                          <input
                            className="form-control"
                            id={`${prefix}tx${txIdx}value`}
                            type="text"
                            value={tx.value}
                            onChange={(e) => updateTxField(idx, txIdx, 'value', e.target.value)}
                          />
                          <div className="input-group-addon">From:</div>
                          <input
                            className="form-control"
                            id={`${prefix}tx${txIdx}from`}
                            type="text"
                            value={tx.from}
                            onChange={(e) => updateTxField(idx, txIdx, 'from', e.target.value)}
                          />
                          <div className="input-group-addon">-&gt;</div>
                          <input
                            className="form-control"
                            id={`${prefix}tx${txIdx}to`}
                            type="text"
                            value={tx.to}
                            onChange={(e) => updateTxField(idx, txIdx, 'to', e.target.value)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="form-group">
                    <label className="col-sm-2 control-label" htmlFor={`${prefix}data`}>
                      Data:
                    </label>
                    <div className="col-sm-10">
                      <textarea
                        className="form-control"
                        id={`${prefix}data`}
                        rows={10}
                        value={block.data}
                        onChange={(e) => updateField(idx, 'data', e.target.value)}
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label className="col-sm-2 control-label" htmlFor={`${prefix}previous`}>
                    Prev:
                  </label>
                  <div className="col-sm-10">
                    <input
                      className="form-control"
                      id={`${prefix}previous`}
                      type="text"
                      value={block.previous}
                      disabled
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="col-sm-2 control-label" htmlFor={`${prefix}hash`}>
                    Hash:
                  </label>
                  <div className="col-sm-10">
                    <input
                      className="form-control"
                      id={`${prefix}hash`}
                      type="text"
                      value={block.hash}
                      disabled
                    />
                  </div>
                </div>

                <div className="form-group">
                  <div className="col-sm-2" />
                  <div className="col-sm-10">
                    <button
                      type="button"
                      className="btn btn-primary ladda-button"
                      id={`${prefix}mineButton`}
                      data-style="expand-right"
                      disabled={miningIndex !== null}
                      onClick={() => handleMine(idx)}
                    >
                      <span className="ladda-label">{isMining ? 'Mining...' : 'Mine'}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        );
      })}
    </div>
  );
}
