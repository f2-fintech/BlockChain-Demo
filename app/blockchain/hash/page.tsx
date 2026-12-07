'use client';

import { useState } from 'react';
import { GuideCard } from '@/components/GuideCard';
import { sha256 } from '@/lib/sha256';

export default function HashPage() {
  const [data, setData] = useState('');
  const hash = sha256(data);

  return (
    <div className="container">
      <div className="fintech-page-header">
        <h1>SHA256 Hash</h1>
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
                </div>
              </div>
              <div className="form-group">
                <label className="col-sm-2 control-label" htmlFor="hash">
                  Hash:
                </label>
                <div className="col-sm-10">
                  <input className="form-control" id="hash" type="text" value={hash} disabled />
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
              'Type "Hello" in the Data box and look at the Hash.',
              'Change just "H" to lowercase "h" — the entire hash changes completely.',
            ]}
            takeaway="Even the smallest change in data produces a totally different hash, making tampering easy to spot."
          />
        </div>
      </div>
    </div>
  );
}
