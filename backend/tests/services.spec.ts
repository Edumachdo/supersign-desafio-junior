import { describe, expect, it, vi } from 'vitest';
import { DocumentStatus, SignerStatus } from '@prisma/client';
import { DocumentService } from '../src/services/document.service.js';
import { SignatureService } from '../src/services/signature.service.js';

function baseDocument(status = DocumentStatus.DRAFT) {
  return {
    id: '00000000-0000-4000-8000-000000000001',
    title: 'Contrato',
    status,
    createdAt: new Date(),
    updatedAt: new Date(),
    signers: [] as any[],
  };
}

describe('DocumentService', () => {
  it('cria um documento', async () => {
    const document = baseDocument();
    const documents = { create: vi.fn().mockResolvedValue(document) } as any;
    const service = new DocumentService(documents, {} as any);
    await expect(service.create('Contrato')).resolves.toEqual(document);
    expect(documents.create).toHaveBeenCalledWith('Contrato');
  });

  it('não envia um documento sem participantes', async () => {
    const document = baseDocument();
    const documents = { findById: vi.fn().mockResolvedValue(document) } as any;
    const service = new DocumentService(documents, {} as any);
    await expect(service.send(document.id)).rejects.toMatchObject({ statusCode: 409 });
  });
});

describe('SignatureService', () => {
  it('permite que um participante assine um documento pendente', async () => {
    const document = {
      ...baseDocument(DocumentStatus.PENDING),
      signers: [
        {
          id: '00000000-0000-4000-8000-000000000002',
          documentId: '00000000-0000-4000-8000-000000000001',
          name: 'João',
          email: 'joao@teste.com',
          status: SignerStatus.PENDING,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    };

    const documents = {
      findById: vi.fn().mockResolvedValue(document),
      updateStatus: vi.fn(),
    } as any;
    const signers = {
      findById: vi.fn().mockResolvedValue(document.signers[0]),
      updateStatus: vi.fn().mockResolvedValue({ ...document.signers[0], status: SignerStatus.COMPLETED }),
      findByDocumentId: vi.fn().mockResolvedValue([]),
    } as any;

    const service = new SignatureService(documents, signers);
    await service.sign(document.id, document.signers[0].id);
    expect(signers.updateStatus).toHaveBeenCalledWith(document.signers[0].id, SignerStatus.COMPLETED);
  });
});
