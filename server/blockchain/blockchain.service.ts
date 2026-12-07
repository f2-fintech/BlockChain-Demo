import { Injectable } from '@nestjs/common';
import { createHash } from 'crypto';

const DIFFICULTY_PATTERN = '0000f';
const MAXIMUM_NONCE = 524288;

@Injectable()
export class BlockchainService {
  /** Compute a lowercase hexadecimal SHA-256 digest for the input text. */
  computeSha256(data: string): string {
    return createHash('sha256').update(data, 'utf8').digest('hex');
  }

  /** Find a nonce producing a hash that matches the difficulty pattern. */
  mineBlock(blockNumber: string, data: string, previous?: string): { nonce: string; hash: string } {
    for (let x = 0; x <= MAXIMUM_NONCE; x++) {
      const nonce = String(x);
      const raw = previous !== undefined ? `${blockNumber}${nonce}${data}${previous}` : `${blockNumber}${nonce}${data}`;
      const hash = this.computeSha256(raw);
      if (hash.slice(0, DIFFICULTY_PATTERN.length) <= DIFFICULTY_PATTERN) {
        return { nonce, hash };
      }
    }
    const fallbackNonce = String(MAXIMUM_NONCE);
    const fallbackRaw =
      previous !== undefined
        ? `${blockNumber}${fallbackNonce}${data}${previous}`
        : `${blockNumber}${fallbackNonce}${data}`;
    return {
      nonce: fallbackNonce,
      hash: this.computeSha256(fallbackRaw),
    };
  }
}
