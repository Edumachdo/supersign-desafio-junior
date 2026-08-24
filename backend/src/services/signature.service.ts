import { DocumentStatus, SignerStatus } from "@prisma/client";
import { AppError } from "../errors/app-error.js";
import { DocumentRepository } from "../repositories/document.repository.js";
import { SignerRepository } from "../repositories/signer.repository.js";

export class SignatureService {
  constructor(
    private readonly documents = new DocumentRepository(),
    private readonly signers = new SignerRepository(),
  ) {}

  async sign(documentId: string, signerId: string) {
    const document = await this.documents.findById(documentId);
    if (!document) throw new AppError("Documento não encontrado", 404);
    if (document.status !== DocumentStatus.PENDING) {
      throw new AppError(
        "Este documento não está disponível para assinatura",
        409,
      );
    }

    const signer = await this.signers.findById(signerId);
    if (!signer || signer.documentId !== documentId) {
      throw new AppError("Participante não encontrado neste documento", 404);
    }
    if (signer.status === SignerStatus.COMPLETED) {
      throw new AppError("Este participante já assinou o documento", 409);
    }

    await this.signers.updateStatus(signerId, SignerStatus.COMPLETED);

    const documentSigners = await this.signers.findAllByDocumentId(documentId);
    const allCompleted =
      documentSigners.length > 0 &&
      documentSigners.every((item) => item.status === SignerStatus.COMPLETED);

    if (allCompleted) {
      await this.documents.updateStatus(documentId, DocumentStatus.COMPLETED);
    }

    return this.documents.findById(documentId);
  }
}
