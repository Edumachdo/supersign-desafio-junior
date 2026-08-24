import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { DocumentService } from "../services/document.service.js";
import { SignatureService } from "../services/signature.service.js";

const documents = new DocumentService();
const signatures = new SignatureService();

export async function listDocuments(_req: FastifyRequest, reply: FastifyReply) {
  return reply.send(await documents.list());
}

export async function getDocument(req: FastifyRequest, reply: FastifyReply) {
  const { id } = z.object({ id: z.string().uuid() }).parse(req.params);
  return reply.send(await documents.get(id));
}

export async function createDocument(req: FastifyRequest, reply: FastifyReply) {
  const { title } = z.object({ title: z.string().min(3) }).parse(req.body);
  return reply.code(201).send(await documents.create(title));
}

export async function addSigner(req: FastifyRequest, reply: FastifyReply) {
  const { id } = z.object({ id: z.string().uuid() }).parse(req.params);
  const body = z
    .object({ name: z.string().min(2), email: z.string().email() })
    .parse(req.body);
  return reply
    .code(201)
    .send(await documents.addSigner(id, body.name, body.email));
}

export async function sendDocument(req: FastifyRequest, reply: FastifyReply) {
  const { id } = z.object({ id: z.string().uuid() }).parse(req.params);
  return reply.send(await documents.send(id));
}

export async function cancelDocument(req: FastifyRequest, reply: FastifyReply) {
  const { id } = z.object({ id: z.string().uuid() }).parse(req.params);
  return reply.send(await documents.cancel(id));
}

export async function signDocument(req: FastifyRequest, reply: FastifyReply) {
  const { id, signerId } = z
    .object({ id: z.string().uuid(), signerId: z.string().uuid() })
    .parse(req.params);
  return reply.send(await signatures.sign(id, signerId));
}
