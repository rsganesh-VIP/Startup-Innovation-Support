import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'StartSync — Where Student Ideas Meet Skilled Builders',
  description: 'Collaborative startup launchpad connecting 1st & 2nd year B.Tech students with ideas to skilled developers, AI roadmapping, real-time workbenches, and verified college networks.',
  keywords: ['Student Startup', 'Co-founder Matcher', 'B.Tech Developers', 'AI Roadmap', 'College Collaboration', 'EdTech'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-gray-100 min-h-screen flex flex-col antialiased selection:bg-accent-orange selection:text-white">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
