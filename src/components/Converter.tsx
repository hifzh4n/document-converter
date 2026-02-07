
"use client"
import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, File, X, ArrowRight, Download, CheckCircle, Loader2, FileImage, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Converter() {
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isConverting, setIsConverting] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isConverted, setIsConverted] = useState(false);
    const [targetFormat, setTargetFormat] = useState('png');
    const [error, setError] = useState<string | null>(null);

    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit for client-side processing

    const resetState = () => {
        setFile(null);
        setPreviewUrl(null);
        setIsConverted(false);
        setProgress(0);
        setError(null);
    };

    const validateFile = (file: File): boolean => {
        if (file.size > MAX_FILE_SIZE) {
            setError(`File size exceeds 10MB limit. Your file is ${(file.size / (1024 * 1024)).toFixed(2)}MB.`);
            return false;
        }

        if (!file.type.startsWith('image/')) {
            setError("Only image files (JPG, PNG, WEBP) are supported for client-side conversion at this time.");
            return false;
        }

        setError(null);
        return true;
    };

    const handleFile = (file: File) => {
        if (validateFile(file)) {
            setFile(file);
            // Create preview URL
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);

            // Reset conversion state
            setIsConverted(false);
            setProgress(0);
        }
    };

    const onDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const onDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            handleFile(droppedFile);
        }
    }, []);

    const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    // Clean up preview URL when file changes or component unmounts
    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    const handleConvert = () => {
        if (!file) return;
        setIsConverting(true);
        setProgress(0);
        setError(null);

        // Simulate conversion progress
        let currentProgress = 0;
        const interval = setInterval(() => {
            currentProgress += 10;
            setProgress(currentProgress > 90 ? 90 : currentProgress); // Cap at 90 until done
        }, 200);

        // Perform actual conversion logic simulation (since jsPDF calls are sync/fast usually, we simulate delay)
        setTimeout(() => {
            clearInterval(interval);
            setProgress(100);
            setIsConverting(false);
            setIsConverted(true);
            triggerConfetti();
        }, 2000);
    };

    const triggerConfetti = () => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    const handleDownload = async () => {
        if (!file) return;

        const originalName = file.name.substring(0, file.name.lastIndexOf('.'));
        const fileName = `${originalName}.${targetFormat}`;

        if (targetFormat === 'pdf' && file.type.startsWith('image/')) {
            try {
                const { jsPDF } = await import('jspdf');
                const doc = new jsPDF();

                const imgData = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = (event) => resolve(event.target?.result as string);
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });

                const imgProps = doc.getImageProperties(imgData);
                const pdfWidth = doc.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
                doc.save(fileName);
            } catch (error) {
                console.error("Conversion failed", error);
                setError("Conversion failed. Please try again.");
            }
        }
        else if (['png', 'jpg', 'webp'].includes(targetFormat) && file.type.startsWith('image/')) {
            // Image format conversion using Canvas
            const img = new Image();
            img.src = URL.createObjectURL(file);
            await new Promise((resolve) => { img.onload = resolve; });

            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(img, 0, 0);
                const mimeType = targetFormat === 'jpg' ? 'image/jpeg' : `image/${targetFormat}`;
                const dataUrl = canvas.toDataURL(mimeType);
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            }
        }
    };

    const supportedFormats = [
        { value: 'pdf', label: 'PDF Document' },
        { value: 'png', label: 'PNG Image' },
        { value: 'jpg', label: 'JPG Image' },
        { value: 'webp', label: 'WebP Image' },
    ];

    return (
        <section id="converter" className="py-20 bg-gray-50 dark:bg-zinc-900/30">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                            Convert Your Images
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Secure, client-side conversion. Your files never leave your device.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-gray-200 dark:border-zinc-800 overflow-hidden transform transition-all hover:shadow-2xl">
                        {/* Drop Zone */}
                        <div
                            className={`p-10 md:p-20 text-center transition-all duration-300 border-b border-gray-100 dark:border-zinc-800 relative z-10 ${isDragging
                                ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 scale-[1.02]'
                                : 'hover:bg-gray-50 dark:hover:bg-zinc-800/50'
                                }`}
                            onDragOver={onDragOver}
                            onDragLeave={onDragLeave}
                            onDrop={onDrop}
                        >
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute top-4 left-0 right-0 mx-auto w-fit bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
                                >
                                    <X className="w-4 h-4" /> {error}
                                </motion.div>
                            )}

                            {!file ? (
                                <div className="space-y-6">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto cursor-pointer"
                                    >
                                        <Upload className="w-10 h-10" />
                                    </motion.div>
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                                            Drag & Drop your image here
                                        </h3>
                                        <p className="text-gray-500 mb-6">
                                            or click to browse from your computer
                                        </p>
                                        <label className="inline-block">
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*"
                                                onChange={onFileSelect}
                                            />
                                            <span className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl cursor-pointer transition-colors shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50">
                                                Choose Image
                                            </span>
                                        </label>
                                    </div>
                                    <p className="text-sm text-gray-400">
                                        Supports JPG, PNG, WEBP (Max 10MB)
                                    </p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                                    <div className="relative mb-6 group">
                                        {previewUrl ? (
                                            <img src={previewUrl} alt="Preview" className="w-32 h-32 object-cover rounded-2xl shadow-md border-2 border-white dark:border-zinc-700" />
                                        ) : (
                                            <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center">
                                                <FileImage className="w-10 h-10" />
                                            </div>
                                        )}

                                        <button
                                            onClick={resetState}
                                            className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                                            title="Remove File"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                                        {file.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-6">
                                        {(file.size / 1024 / 1024).toFixed(2)} MB
                                    </p>

                                    {!isConverting && !isConverted && (
                                        <button
                                            onClick={resetState}
                                            className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 text-sm"
                                        >
                                            <X className="w-4 h-4" /> Remove File
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Controls */}
                        <AnimatePresence>
                            {file && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="bg-gray-50 dark:bg-zinc-800/30 border-t border-gray-100 dark:border-zinc-800"
                                >
                                    <div className="p-8">
                                        {!isConverting && !isConverted ? (
                                            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                                <div className="flex items-center gap-4 w-full md:w-auto">
                                                    <span className="text-gray-600 dark:text-gray-300 font-medium whitespace-nowrap">Convert to:</span>
                                                    <select
                                                        value={targetFormat}
                                                        onChange={(e) => setTargetFormat(e.target.value)}
                                                        className="w-full md:w-auto flex-1 p-3 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                                                    >
                                                        {supportedFormats.map(fmt => (
                                                            <option key={fmt.value} value={fmt.value}>{fmt.label}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <button
                                                    onClick={handleConvert}
                                                    className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-blue-500/30"
                                                >
                                                    Convert Now <ArrowRight className="w-5 h-5" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="text-center py-4">
                                                {isConverting ? (
                                                    <div className="space-y-4 max-w-md mx-auto">
                                                        <div className="flex items-center justify-center gap-3 text-blue-600 dark:text-blue-400 font-semibold text-lg animate-pulse">
                                                            <Loader2 className="w-6 h-6 animate-spin" />
                                                            Converting... {progress}%
                                                        </div>
                                                        <div className="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2.5 overflow-hidden">
                                                            <div
                                                                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out"
                                                                style={{ width: `${progress}%` }}
                                                            />
                                                        </div>
                                                        <p className="text-sm text-gray-400 italic">Processing your image securely on your device...</p>
                                                    </div>
                                                ) : (
                                                    <motion.div
                                                        initial={{ scale: 0.9, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        className="space-y-6"
                                                    >
                                                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20">
                                                            <CheckCircle className="w-10 h-10" />
                                                        </div>
                                                        <div>
                                                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                                                Conversion Complete!
                                                            </h3>
                                                            <p className="text-gray-500">
                                                                Your converted file is ready.
                                                            </p>
                                                        </div>
                                                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                                            <button
                                                                onClick={() => void handleDownload()}
                                                                className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-green-500/30 transition-transform hover:scale-105 active:scale-95"
                                                            >
                                                                <Download className="w-5 h-5" /> Download {targetFormat.toUpperCase()}
                                                            </button>
                                                            <button
                                                                onClick={resetState}
                                                                className="px-8 py-3 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
                                                            >
                                                                Convert Another
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
