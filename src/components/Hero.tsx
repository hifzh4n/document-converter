
"use client"
import { motion } from 'framer-motion';
import { ArrowRight, FileText, RefreshCw, Zap, FileImage } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 dark:bg-blue-900/20 blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-purple-100 dark:bg-purple-900/20 blur-3xl opacity-50" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6 border border-blue-100 dark:border-blue-800">
                        #1 Secure Image Converter
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent leading-tight">
                        Convert Your Images Safely & Instantly
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                        Convert JPG, PNG, and WEBP files directly in your browser. No uploads, 100% private, and completely free.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a href="#converter" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/30">
                            Start Converting <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </motion.div>

                {/* Floating Icons Animation */}
                <div className="mt-20 relative h-64 w-full flex justify-center items-center">
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute left-[10%] md:left-[25%] p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-blue-500/10 border border-gray-100 dark:border-gray-700"
                    >
                        <FileImage className="w-12 h-12 text-green-500" />
                        <span className="font-bold text-gray-500 text-xs mt-1 block text-center">PNG</span>
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1, rotate: 360 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="z-10 p-6 bg-blue-600 rounded-full shadow-2xl shadow-blue-600/40"
                    >
                        <RefreshCw className="w-16 h-16 text-white" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        className="absolute right-[10%] md:right-[25%] p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-xl shadow-purple-500/10 border border-gray-100 dark:border-gray-700"
                    >
                        <FileText className="w-12 h-12 text-blue-500" />
                        <span className="font-bold text-gray-500 text-xs mt-1 block text-center">JPG</span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
