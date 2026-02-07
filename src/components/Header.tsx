"use client"
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

import Image from 'next/image';

export default function Header() {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
        >
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    <Image src="/logo.svg" alt="Tukar.io Logo" width={32} height={32} className="rounded-lg" />
                    <span>Tukar.io</span>
                </Link>
            </div>
        </motion.header>
    );
}
