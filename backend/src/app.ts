import cors from '@fastify/cors';
import Fastify from 'fastify';
import { ZodError } from 'zod';
import { AppError } from './errors/app-error.js';
import { documentRoutes } from './routes/document.routes.js';

export async function buildApp() {
  const app = Fastify({ logger: false });

  await app.register(cors, {
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3001',
  });

  app.get('/health', async () => ({ status: 'ok' }));
  await app.register(documentRoutes);

  app.setErrorHandler((error, _req, reply) => {
    if (error instanceof ZodError) {
      return reply.code(400).send({ message: 'Dados inválidos', issues: error.issues });
    }
    if (error instanceof AppError) {
      return reply.code(error.statusCode).send({ message: error.message });
    }
    app.log.error(error);
    return reply.code(500).send({ message: 'Erro interno do servidor' });
  });

  return app;
}
