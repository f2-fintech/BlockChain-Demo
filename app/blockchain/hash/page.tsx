'use client';

import { useState } from 'react';
import { GuideCard } from '@/components/GuideCard';
import { StepNav } from '@/components/StepNav';
import { sha256 } from '@/lib/sha256';

export default function HashPage() {
  const [data, setData] = useState('');
  const hash = sha256(data);

  return (
    <div className="container">
      <div className="fintech-page-header">
        <div className="fintech-step-tag">Step 1 of 5 &middot; Cryptography</div>
        <h1>SHA256 Hash</h1>
        <p className="fintech-page-subtitle">
          Every piece of text produces a unique 64-character digital fingerprint. Change one character and watch the entire hash transform.
        </p>
      </div>

      <div className="row">
        <div className="col-md-8">
          <div className="well" id="well1">
            <form className="form-horizontal" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label className="col-sm-2 control-label" htmlFor="data">
                  Data:
                </label>
                <div className="col-sm-10">
                  <textarea
                    className="form-control"
                    id="data"
                    rows={10}
                    placeholder="Type any text or transaction details here..."
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                  />
                  <div className="fintech-helper-row">
                    <span>Quick examples:</span>
                    <button
                      type="button"
                      className="btn btn-default btn-xs"
                      onClick={() => setData('Hello')}
                    >
                      Try &quot;Hello&quot;
                    </button>
                    <button
                      type="button"
                      className="btn btn-default btn-xs"
                      onClick={() => setData('hello')}
                    >
                      Try &quot;hello&quot;
                    </button>
                    <button
                      type="button"
                      className="btn btn-default btn-xs"
                      onClick={() => setData('FINTECH: Alice -> Bob $25.00')}
                    >
                      Sample Transaction
                    </button>
                    {data && (
                      <button
                        type="button"
                        className="btn btn-link btn-xs"
                        onClick={() => setData('')}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label className="col-sm-2 control-label" htmlFor="hash">
                  Hash:
                </label>
                <div className="col-sm-10">
                  <input className="form-control" id="hash" type="text" value={hash} disabled />
                  <p className="fintech-field-hint">
                    Always 64 hex characters ({data.length} input character{data.length === 1 ? '' : 's'} hashed).
                    Same input always gives the exact same fingerprint.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="col-md-4">
          <GuideCard
            title="What is a Hash?"
            summary="A SHA-256 hash converts any input text into a unique 64-character digital fingerprint."
            trySteps={[
              'Click Try "Hello" and notice the first few characters of the Hash.',
              'Now click Try "hello" — changing just one capital letter changes all 64 characters.',
            ]}
            takeaway="Hashing is one-way: you can verify data matches a fingerprint, without exposing private data inside the hash."
          />
        </div>
      </div>

      <StepNav stepNumber={1} next={{ href: '/blockchain/block', label: 'Block Mining' }} />
    </div>
  );
}
