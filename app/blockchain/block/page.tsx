'use client';

import { useState } from 'react';
import { GuideCard } from '@/components/GuideCard';
import { StepNav } from '@/components/StepNav';
import { formatBlockText, isValidHash, mineBlock } from '@/lib/blockchain';
import { sha256 } from '@/lib/sha256';

export default function BlockPage() {
  const [blockNumber, setBlockNumber] = useState('1');
  const [nonce, setNonce] = useState('72608');
  const [data, setData] = useState('');
  const [mining, setMining] = useState(false);

  const hash = sha256(formatBlockText(blockNumber, nonce, data));
  const valid = isValidHash(hash);

  function handleMine() {
    if (mining) return;
    setMining(true);
    setTimeout(() => {
      const result = mineBlock(blockNumber, data);
      setNonce(result.nonce);
      setMining(false);
    }, 150);
  }

  function handleReset() {
    if (mining) return;
    setBlockNumber('1');
    setNonce('72608');
    setData('');
  }

  return (
    <div className="container">
      <div className="fintech-page-header">
        <div className="fintech-step-tag">Step 2 of 5 &middot; Proof of Work</div>
        <h1>Block</h1>
        <p className="fintech-page-subtitle">
          A block is valid only when its Hash starts with <code>0000</code>. Change the Data to break the block, then click <strong>Mine</strong> to find a new Nonce.
        </p>
      </div>

      <div className="row">
        <div className="col-md-8">
          <div className={`well ${valid ? 'well-success' : 'well-error'}`} id="block1chain1well">
            <div className="fintech-block-caption">
              <span>
                {valid
                  ? 'Valid Block — Hash starts with 0000 (Proof-of-Work target met)'
                  : 'Invalid Block — Hash does not start with 0000. Click Mine to seal it.'}
              </span>
            </div>

            <form className="form-horizontal" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label className="col-sm-2 control-label" htmlFor="block1chain1number">
                  Block:
                </label>
                <div className="col-sm-10">
                  <div className="input-group">
                    <span className="input-group-addon">#</span>
                    <input
                      className="form-control"
                      id="block1chain1number"
                      type="number"
                      value={blockNumber}
                      onChange={(e) => setBlockNumber(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="col-sm-2 control-label" htmlFor="block1chain1nonce">
                  Nonce:
                </label>
                <div className="col-sm-10">
                  <input
                    className="form-control"
                    id="block1chain1nonce"
                    type="text"
                    value={nonce}
                    onChange={(e) => setNonce(e.target.value)}
                  />
                  <p className="fintech-field-hint">
                    &quot;Number used once&quot; — miners test values (0, 1, 2...) until the Hash starts with 0000.
                  </p>
                </div>
              </div>

              <div className="form-group">
                <label className="col-sm-2 control-label" htmlFor="block1chain1data">
                  Data:
                </label>
                <div className="col-sm-10">
                  <textarea
                    className="form-control"
                    id="block1chain1data"
                    rows={10}
                    placeholder="Type anything here or click Try Editing Data below..."
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                  />
                  <div className="fintech-helper-row">
                    <button
                      type="button"
                      className="btn btn-default btn-xs"
                      onClick={() => setData('FINTECH Transfer: $100 -> Alice')}
                    >
                      Try Editing Data
                    </button>
                    <button type="button" className="btn btn-default btn-xs" onClick={handleReset}>
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              <div className="form-group" id="state">
                <label className="col-sm-2 control-label" htmlFor="block1chain1hash">
                  Hash:
                </label>
                <div className="col-sm-10">
                  <input className="form-control" id="block1chain1hash" type="text" value={hash} disabled />
                </div>
              </div>

              <div className="form-group">
                <div className="col-sm-2" />
                <div className="col-sm-10">
                  <button
                    type="button"
                    className="btn btn-primary ladda-button"
                    id="block1chain1mineButton"
                    data-style="expand-right"
                    disabled={mining}
                    onClick={handleMine}
                  >
                    <span className="ladda-label">{mining ? 'Mining...' : 'Mine'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="col-md-4">
          <GuideCard
            title="What is Mining & Nonce?"
            summary="A valid block requires a hash starting with four zeros (0000...). Miners test different Nonce numbers until they find one that works."
            trySteps={[
              'Click "Try Editing Data" — the card turns red because the hash breaks.',
              'Click Mine to automatically discover a new valid Nonce.',
            ]}
            takeaway="Blue means sealed by Proof-of-Work; red means the block was modified and must be re-mined."
          />
        </div>
      </div>

      <StepNav
        stepNumber={2}
        prev={{ href: '/blockchain/hash', label: 'SHA256 Hash' }}
        next={{ href: '/blockchain/blockchain', label: 'Blockchain' }}
      />
    </div>
  );
}
