import { DocumentStatus } from "@prisma/client";
import { AppError } from "../errors/app-error.js";
import { DocumentRepository } from "../repositories/document.repository.js";
import { SignerRepository } from "../repositories/signer.repository.js";

export class DocumentService {
  constructor(
    private readonly documents = new DocumentRepository(),
    private readonly signers = new SignerRepository(),
  ) {}

  create(title: string) {
    return this.documents.create(title);
  }

  list() {
    return this.documents.list();
  }

  async get(id: string) {
    const document = await this.documents.findById(id);
    if (!document) throw new AppError("Documento não encontrado", 404);
    return document;
  }

  async addSigner(documentId: string, name: string, email: string) {
    const document = await this.get(documentId);
    if (document.status !== DocumentStatus.DRAFT) {
      throw new AppError(
        "Participantes só podem ser adicionados em rascunhos",
        409,
      );
    }
    return this.signers.create(documentId, name, email);
  }

  async send(documentId: string) {
    const document = await this.get(documentId);
    if (document.status !== DocumentStatus.DRAFT) {
      throw new AppError(
        "Apenas documentos em rascunho podem ser enviados",
        409,
      );
    }
    if (document.signers.length === 0) {
      throw new AppError(
        "Adicione ao menos um participante antes de enviar",
        409,
      );
    }
    return this.documents.updateStatus(documentId, DocumentStatus.PENDING);
  }

  async cancel(documentId: string) {
    const document = await this.get(documentId);
    if (document.status !== DocumentStatus.PENDING) {
      throw new AppError(
        "Apenas documentos pendentes podem ser cancelados",
        409,
      );
    }
    return this.documents.cancel(documentId);
  }
}
