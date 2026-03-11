import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Formação em Tanatopraxia | BahiaPrev - Professor Evaldo Belinato',
  description: 'Curso presencial e imersivo de Tanatopraxia com o Professor Evaldo Belinato. Garanta sua vaga em nossa turma reduzida com certificação nacional.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
