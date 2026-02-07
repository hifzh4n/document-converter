
"use client"
import { FileText } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-zinc-900 text-white py-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
                        <img src="/logo.svg" alt="Tukar.io Logo" className="w-8 h-8 rounded-lg" />
                        <span>Tukar.io - Image Tools</span>
                    </Link>


                </div>

                <div className="border-t border-zinc-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Tukar.io Image Tools. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
