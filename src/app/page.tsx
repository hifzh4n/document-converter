
"use client"
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Converter from '@/components/Converter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black overflow-x-hidden">
      <Header />
      <Hero />
      <Converter />
      <Footer />
    </main>
  );
}
