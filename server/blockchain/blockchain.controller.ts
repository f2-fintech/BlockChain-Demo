import { Body, Controller, Get, Post } from '@nestjs/common';
import { BlockchainService } from './blockchain.service';

@Controller('api')
export class BlockchainController {
  constructor(private readonly blockchainService: BlockchainService) {}

  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Post('hash')
  computeHash(@Body() body: { data?: string }) {
    const data = typeof body?.data === 'string' ? body.data : '';
    return {
      hash: this.blockchainService.computeSha256(data),
    };
  }

  @Post('mine')
  mine(@Body() body: { blockNumber?: string | number; data?: string; previous?: string }) {
    const blockNumber = body?.blockNumber !== undefined ? String(body.blockNumber) : '1';
    const data = typeof body?.data === 'string' ? body.data : '';
    const previous = typeof body?.previous === 'string' ? body.previous : undefined;
    return this.blockchainService.mineBlock(blockNumber, data, previous);
  }
}
