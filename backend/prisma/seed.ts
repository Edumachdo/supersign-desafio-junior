import 'dotenv/config';
import { DocumentStatus, PrismaClient, SignerStatus } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  await db.signer.deleteMany();
  await db.document.deleteMany();

  await db.document.create({
    data: {
      title: 'Contrato de Prestação de Serviços - Exemplo',
      status: DocumentStatus.PENDING,
      signers: {
        create: [
          { name: 'João da Silva', email: 'joao@exemplo.com', status: SignerStatus.PENDING },
          { name: 'Maria Santos', email: 'maria@exemplo.com', status: SignerStatus.PENDING },
        ],
      },
    },
  });

  await db.document.create({
    data: {
      title: 'Termo de Confidencialidade',
      status: DocumentStatus.DRAFT,
      signers: {
        create: [{ name: 'Carlos Souza', email: 'carlos@exemplo.com' }],
      },
    },
  });

  console.log('Dados de exemplo criados.');
}

main().finally(() => db.$disconnect());
