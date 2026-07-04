import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Via Roma — Rise & Fall of an Empire',
  description:
    'Travel through 1,200 years of Roman history. Make your choices, watch the empire rise and fall around you.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Cinzel — carved capitals for headings; EB Garamond — body serif */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
