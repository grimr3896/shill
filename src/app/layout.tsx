
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dahab Shiil | National Investment Platform',
  description: 'Empowering national progress through strategic citizen investments in infrastructure, energy, and agriculture.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased text-foreground bg-background">{children}</body>
    </html>
  );
}
