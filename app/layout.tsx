import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'ShaderForge — Interactive WebGL Shader Studio & React Exporter',
  description:
    'GPU-accelerated GLSL fragment shaders, live uniform tuning, React TSX export, and FastAPI preset compiler.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-[#F2F2EF] text-neutral-950 dark:bg-[#111115] dark:text-[#F4F4F5] font-sans transition-colors duration-200"
      >
        {children}
      </body>
    </html>
  );
}
