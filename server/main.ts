import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import type { NextFunction, Request, Response } from 'express';
import next from 'next';
import { AppModule } from './app.module';

async function bootstrap() {
  const dev = process.env.NODE_ENV !== 'production';
  const nextApp = next({ dev, dir: process.cwd() });
  await nextApp.prepare();
  const handle = nextApp.getRequestHandler();

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Forward all non-API requests to Next.js so backend and frontend run in one server.
  app.use((req: Request, res: Response, nextFn: NextFunction) => {
    if (req.path.startsWith('/api')) {
      return nextFn();
    }
    return handle(req, res);
  });

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port, '0.0.0.0');
}

bootstrap();
