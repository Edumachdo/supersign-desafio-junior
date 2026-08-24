import { PrismaClient, SignerStatus } from "@prisma/client";
import { prisma } from "../lib/prisma.js";

export class SignerRepository {
  constructor(private readonly db: PrismaClient = prisma) {}

  create(documentId: string, name: string, email: string) {
    return this.db.signer.create({ data: { documentId, name, email } });
  }

  findById(id: string) {
    return this.db.signer.findUnique({ where: { id } });
  }

  updateStatus(id: string, status: SignerStatus) {
    return this.db.signer.update({ where: { id }, data: { status } });
  }

  // Regra legada: este método foi criado originalmente para listar quem ainda
  // precisa assinar. Outros serviços passaram a reutilizá-lo ao longo do tempo.
  findByDocumentId(documentId: string) {
    return this.db.signer.findMany({
      where: {
        documentId,
        status: SignerStatus.PENDING,
      },
      orderBy: { createdAt: "asc" },
    });
  }

  findAllByDocumentId(documentId: string) {
    return this.db.signer.findMany({
      where: { documentId },
      orderBy: { createdAt: "asc" },
    });
  }
}
