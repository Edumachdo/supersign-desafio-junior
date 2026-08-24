"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { Document, request } from "@/lib/api";

export default function DocumentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [id, setId] = useState("");
  const [document, setDocument] = useState<Document | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    params.then((value) => setId(value.id));
  }, [params]);
  useEffect(() => {
    if (id) load();
  }, [id]);

  async function load() {
    try {
      setDocument(await request<Document>(`/documents/${id}`));
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function action(path: string) {
    setError("");
    setMessage("");
    try {
      await request(path, { method: "POST" });
      await load();
      setMessage("Operação realizada.");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function addSigner(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await request(`/documents/${id}/signers`, {
        method: "POST",
        body: JSON.stringify({ name, email }),
      });
      setName("");
      setEmail("");
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (!document)
    return (
      <>
        <Link className="back" href="/">
          ← Voltar
        </Link>
        {error ? <div className="error">{error}</div> : <p>Carregando...</p>}
      </>
    );

  return (
    <>
      <Link className="back" href="/">
        ← Voltar aos documentos
      </Link>
      <div className="page-title">
        <div>
          <h1>{document.title}</h1>
          <div className="status-line">
            <span className={`badge ${document.status}`}>
              {document.status}
            </span>
            <span className="muted small">ID {document.id}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {document.status === "DRAFT" && (
            <button
              className="button"
              onClick={() => action(`/documents/${id}/send`)}
            >
              Enviar para assinatura
            </button>
          )}
          {document.status === "PENDING" && (
            <button
              className="button secondary"
              onClick={() => action(`/documents/${id}/cancel`)}
            >
              Cancelar documento
            </button>
          )}
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      {message && <div className="success">{message}</div>}
      <div className="grid">
        <section className="card section">
          <h2>Participantes</h2>
          {document.signers.length === 0 && (
            <p className="muted">Nenhum participante cadastrado.</p>
          )}
          {document.signers.map((signer) => (
            <div className="signer" key={signer.id}>
              <div>
                <div className="signer-name">{signer.name}</div>
                <div className="muted small">{signer.email}</div>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span className={`badge ${signer.status}`}>
                  {signer.status}
                </span>
                {document.status === "PENDING" &&
                  signer.status === "PENDING" && (
                    <button
                      className="button"
                      onClick={() =>
                        action(`/documents/${id}/signers/${signer.id}/sign`)
                      }
                    >
                      Simular assinatura
                    </button>
                  )}
              </div>
            </div>
          ))}
        </section>
        <aside className="card section">
          <h2>Adicionar participante</h2>
          <p className="muted small">
            Disponível apenas enquanto o documento estiver em rascunho.
          </p>
          <form className="form" onSubmit={addSigner}>
            <input
              className="input"
              placeholder="Nome"
              required
              disabled={document.status !== "DRAFT"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="input"
              type="email"
              placeholder="E-mail"
              required
              disabled={document.status !== "DRAFT"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="button secondary"
              disabled={document.status !== "DRAFT"}
            >
              Adicionar
            </button>
          </form>
          <p className="muted small" style={{ marginTop: 24 }}>
            Este ambiente é propositalmente simplificado e não envia e-mails
            reais.
          </p>
        </aside>
      </div>
    </>
  );
}
