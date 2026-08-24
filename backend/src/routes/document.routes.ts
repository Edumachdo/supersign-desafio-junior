import { FastifyInstance } from "fastify";
import {
  addSigner,
  cancelDocument,
  createDocument,
  getDocument,
  listDocuments,
  sendDocument,
  signDocument,
} from "../controllers/document.controller.js";

export async function documentRoutes(app: FastifyInstance) {
  app.get("/documents", listDocuments);
  app.get("/documents/:id", getDocument);
  app.post("/documents", createDocument);
  app.post("/documents/:id/signers", addSigner);
  app.post("/documents/:id/send", sendDocument);
  app.post("/documents/:id/cancel", cancelDocument);
  app.post("/documents/:id/signers/:signerId/sign", signDocument);
}
