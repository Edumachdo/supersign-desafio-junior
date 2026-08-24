import { DocumentStatus, PrismaClient } from "@prisma/client";
import { prisma } from "../lib/prisma.js";

export class DocumentRepository {
  constructor(private readonly db: PrismaClient = prisma) {}

  create(title: string) {
    return this.db.document.create({ data: { title } });
  }

  list() {
    return this.db.document.findMany({
      include: { signers: true },
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id: string) {
    return this.db.document.findUnique({
      where: { id },
      include: { signers: { orderBy: { createdAt: "asc" } } },
    });
  }

  updateStatus(id: string, status: DocumentStatus) {
    return this.db.document.update({
      where: { id },
      data: { status },
      include: { signers: true },
    });
  }

  cancel(id: string) {
    return this.db.document.update({
      where: { id },
      data: { status: DocumentStatus.CANCELED, canceledAt: new Date() },
      include: { signers: true },
    });
  }
}
