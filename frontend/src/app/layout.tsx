import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SuperSign | Ambiente de Teste',
  description: 'Aplicação simplificada para desafio técnico',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="topbar">
          <div className="brand"><span>Super</span>Sign</div>
          <div className="environment">Ambiente de teste</div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
