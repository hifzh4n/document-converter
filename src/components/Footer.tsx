
"use client"
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-zinc-900 text-white py-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
                        <Image src="/logo.svg" alt="Tukar.io Logo" width={32} height={32} className="rounded-lg" />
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
