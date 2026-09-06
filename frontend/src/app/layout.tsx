import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import PageLoader from '@/components/PageLoader';
import Navbar from '@/components/Navbar';
import { ClientProviders } from '@/components/providers/ClientProviders';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  title: 'Aura | Cinematic 3D Maison E-commerce',
  description: 'High-fidelity, interactive 3D lifestyle and e-commerce experience.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-zinc-950 text-zinc-100 selection:bg-white selection:text-black">
        <ClientProviders>
          <PageLoader />
          <Navbar />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}

