import { sha256 } from './sha256';

export const DIFFICULTY_MAJOR = 4;
export const DIFFICULTY_MINOR = 15;
export const DIFFICULTY_PATTERN = '0'.repeat(DIFFICULTY_MAJOR) + DIFFICULTY_MINOR.toString(16);
export const MAXIMUM_NONCE = 8 * Math.pow(16, DIFFICULTY_MAJOR); // 524288
export const GENESIS_PREV_HASH = '0'.repeat(64);

export interface TransactionItem {
  value: string;
  from: string;
  to: string;
}

export interface ChainBlockInput {
  number: string;
  nonce: string;
  data: string;
  txs?: TransactionItem[];
}

export interface ComputedChainBlock extends ChainBlockInput {
  previous: string;
  hash: string;
  valid: boolean;
}

export const DEFAULT_PEERS = [
  { chainId: 1, label: 'Peer A' },
  { chainId: 2, label: 'Peer B' },
  { chainId: 3, label: 'Peer C' },
];

export const DEFAULT_CHAIN_BLOCKS: ChainBlockInput[] = [
  { number: '1', nonce: '11316', data: '' },
  { number: '2', nonce: '35230', data: '' },
  { number: '3', nonce: '12937', data: '' },
  { number: '4', nonce: '35990', data: '' },
  { number: '5', nonce: '56265', data: '' },
];

export const DEFAULT_TOKENS_BLOCKS: ChainBlockInput[] = [
  {
    number: '1',
    nonce: '139358',
    data: '',
    txs: [
      { value: '25.00', from: 'Darcy', to: 'Bingley' },
      { value: '4.27', from: 'Elizabeth', to: 'Jane' },
      { value: '19.22', from: 'Wickham', to: 'Lydia' },
      { value: '106.44', from: 'Lady Catherine de Bourgh', to: 'Collins' },
      { value: '6.42', from: 'Charlotte', to: 'Elizabeth' },
    ],
  },
  {
    number: '2',
    nonce: '39207',
    data: '',
    txs: [
      { value: '97.67', from: 'Ripley', to: 'Lambert' },
      { value: '48.61', from: 'Kane', to: 'Ash' },
      { value: '6.15', from: 'Parker', to: 'Dallas' },
      { value: '10.44', from: 'Hicks', to: 'Newt' },
      { value: '88.32', from: 'Bishop', to: 'Burke' },
      { value: '45.00', from: 'Hudson', to: 'Gorman' },
      { value: '92.00', from: 'Vasquez', to: 'Apone' },
    ],
  },
  {
    number: '3',
    nonce: '13804',
    data: '',
    txs: [
      { value: '10.00', from: 'Emily', to: 'Jackson' },
      { value: '5.00', from: 'Madison', to: 'Jackson' },
      { value: '20.00', from: 'Lucas', to: 'Grace' },
    ],
  },
  {
    number: '4',
    nonce: '20688',
    data: '',
    txs: [
      { value: '62.19', from: 'Rick', to: 'Ilsa' },
      { value: '867.96', from: 'Captain Louis Renault', to: 'Strasser' },
      { value: '276.15', from: 'Victor Laszlo', to: 'Ilsa' },
      { value: '97.13', from: 'Rick', to: 'Sam' },
      { value: '119.63', from: 'Captain Louis Renault', to: 'Jan Brandel' },
    ],
  },
  {
    number: '5',
    nonce: '33083',
    data: '',
    txs: [
      { value: '14.12', from: 'Denise Lovett', to: 'Edmund Lovett' },
      { value: '2,760.29', from: 'Lord Glendenning', to: 'John Moray' },
      { value: '413.78', from: 'Katherine Glendenning', to: 'Miss Audrey' },
    ],
  },
];

/** Deep-clone a list of chain blocks so each peer chain has independent mutable state. */
export function cloneChainBlocks(blocks: ChainBlockInput[]): ChainBlockInput[] {
  return blocks.map((block) => ({
    ...block,
    txs: block.txs ? block.txs.map((tx) => ({ ...tx })) : undefined,
  }));
}

/** Check whether a SHA-256 hex digest satisfies the target leading-zero pattern. */
export function isValidHash(hash: string): boolean {
  return hash.slice(0, DIFFICULTY_PATTERN.length) <= DIFFICULTY_PATTERN;
}

/** Build the exact raw block string hashed by all interactive modules. */
export function formatBlockText(
  blockNumber: string,
  nonce: string,
  data: string,
  previous?: string,
  txs?: TransactionItem[],
): string {
  const payload = txs ? txs.map((tx) => `${tx.value}${tx.from}${tx.to}`).join('') : data;
  return previous !== undefined ? `${blockNumber}${nonce}${payload}${previous}` : `${blockNumber}${nonce}${payload}`;
}

/** Recompute previous hashes, block hashes, and validity across all blocks in a chain. */
export function computeChain(blocks: ChainBlockInput[]): ComputedChainBlock[] {
  const result: ComputedChainBlock[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const previous = i === 0 ? GENESIS_PREV_HASH : result[i - 1].hash;
    const hash = sha256(
      formatBlockText(blocks[i].number, blocks[i].nonce, blocks[i].data, previous, blocks[i].txs),
    );
    result.push({
      ...blocks[i],
      previous,
      hash,
      valid: isValidHash(hash),
    });
  }
  return result;
}

/** Mine a valid nonce up to MAXIMUM_NONCE for the given block fields. */
export function mineBlock(
  blockNumber: string,
  data: string,
  previous?: string,
  txs?: TransactionItem[],
): { nonce: string; hash: string } {
  for (let x = 0; x <= MAXIMUM_NONCE; x++) {
    const nonce = String(x);
    const hash = sha256(formatBlockText(blockNumber, nonce, data, previous, txs));
    if (isValidHash(hash)) {
      return { nonce, hash };
    }
  }
  const fallbackNonce = String(MAXIMUM_NONCE);
  return {
    nonce: fallbackNonce,
    hash: sha256(formatBlockText(blockNumber, fallbackNonce, data, previous, txs)),
  };
}
