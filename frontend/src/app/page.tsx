'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { Document, request } from '@/lib/api';

export default function Home() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try { setDocuments(await request<Document[]>('/documents')); }
    catch (e) { setError((e as Error).message); }
  }

  useEffect(() => { load(); }, []);

  async function create(e: FormEvent) {
    e.preventDefault(); setError('');
    try {
      await request('/documents', { method: 'POST', body: JSON.stringify({ title }) });
      setTitle(''); await load();
    } catch (e) { setError((e as Error).message); }
  }

  return <>
    <div className="page-title"><div><h1>Documentos</h1><div className="muted">Gerencie documentos e acompanhe assinaturas.</div></div></div>
    {error && <div className="error">{error}</div>}
    <div className="grid">
      <div className="document-list">
        {documents.map((doc) => <div className="card document-row" key={doc.id}>
          <div><div className="document-title">{doc.title}</div><div className="muted small">{doc.signers.length} participante(s)</div></div>
          <span className={`badge ${doc.status}`}>{doc.status}</span>
          <Link className="button secondary" href={`/documents/${doc.id}`}>Visualizar</Link>
        </div>)}
      </div>
      <aside className="card section">
        <h2>Novo documento</h2><p className="muted small">Crie um rascunho para simular novos fluxos.</p>
        <form className="form" onSubmit={create}>
          <input className="input" required minLength={3} placeholder="Título do documento" value={title} onChange={(e) => setTitle(e.target.value)} />
          <button className="button" type="submit">Criar documento</button>
        </form>
      </aside>
    </div>
  </>;
}
