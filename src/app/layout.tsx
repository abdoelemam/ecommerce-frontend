import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Cairo } from 'next/font/google';
import './globals.css';
import Providers from './Providers';
import LayoutShell from '../components/layout/LayoutShell';
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-arabic', weight: ['400', '500', '600', '700', '800', '900'] });

export const metadata: Metadata = {
  title: 'Aurora - Premium Shopping',
  description: 'Experience the pinnacle of online shopping with Aurora',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={cn("font-sans", geist.variable, cairo.variable)} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>
          <LayoutShell>
            {children}
          </LayoutShell>
          <Toaster position="bottom-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
