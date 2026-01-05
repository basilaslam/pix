"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px]">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-6"
                >
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                    v2.0 is now live with API support
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
                >
                    Stop coding PDFs.<br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                        Design them.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    Build beautiful invoices, reports, and contracts visually. Export as React code or generate PDFs instantly via our API. The Wix for PDFs is finally here.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                >
                    <Link
                        href="#"
                        className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold shadow-xl shadow-indigo-500/30 transition transform hover:-translate-y-1"
                    >
                        Start Building Free
                    </Link>
                    <Link
                        href="#developers"
                        className="w-full sm:w-auto px-8 py-3.5 bg-white border border-slate-200 text-slate-700 hover:border-slate-300 rounded-full font-semibold transition flex items-center justify-center gap-2"
                    >
                        <FileText className="w-5 h-5" />
                        View Documentation
                    </Link>
                </motion.div>

                {/* UI Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="relative mx-auto max-w-5xl"
                >
                    <div className="rounded-xl bg-slate-900 p-2 shadow-2xl ring-1 ring-slate-900/10">
                        <div className="rounded-lg bg-slate-800 overflow-hidden relative aspect-[16/9] border border-slate-700/50 flex">
                            {/* Sidebar Mockup */}
                            <div className="w-16 border-r border-slate-700 flex flex-col items-center py-4 gap-4">
                                <div className="w-8 h-8 bg-slate-700 rounded-md"></div>
                                <div className="w-8 h-8 bg-slate-700 rounded-md"></div>
                                <div className="w-8 h-8 bg-slate-700 rounded-md"></div>
                            </div>
                            {/* Canvas Area */}
                            <div className="flex-1 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                                {/* A4 Paper Mockup */}
                                <div className="bg-white w-[280px] h-[400px] shadow-lg p-6 relative">
                                    <div className="h-4 w-1/3 bg-slate-200 mb-4 rounded"></div>
                                    <div className="h-2 w-full bg-slate-100 mb-2 rounded"></div>
                                    <div className="h-2 w-full bg-slate-100 mb-2 rounded"></div>
                                    <div className="h-2 w-2/3 bg-slate-100 mb-8 rounded"></div>
                                    {/* Table Mockup */}
                                    <div className="border border-slate-200 rounded">
                                        <div className="h-6 bg-slate-50 border-b border-slate-200"></div>
                                        <div className="h-6 border-b border-slate-200"></div>
                                        <div className="h-6 border-b border-slate-200"></div>
                                    </div>
                                    {/* Cursor Mockup */}
                                    <motion.div
                                        animate={{
                                            x: [0, 50, 0],
                                            y: [0, 20, 0],
                                        }}
                                        transition={{
                                            duration: 4,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                        className="absolute bottom-10 right-10 pointer-events-none"
                                    >
                                        <svg
                                            className="text-indigo-600 drop-shadow-md"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <path d="M5.5 3.21l10.8 5.23c.8.39.95 1.45.28 2.05l-3.37 3.01 2.3 5.5a1 1 0 0 1-1.84.77l-2.3-5.5-2.7 2.7c-.6.6-1.66.45-2.05-.28L1.5 5.92c-.39-.8 1.2-2.3 4-2.71z" />
                                        </svg>
                                        <div className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full absolute top-4 left-2">
                                            You
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                            {/* Properties Panel */}
                            <div className="w-48 bg-white border-l border-slate-200 p-3 hidden sm:block">
                                <div className="h-3 w-1/2 bg-slate-200 mb-4 rounded"></div>
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                    <div className="h-8 bg-slate-100 rounded"></div>
                                    <div className="h-8 bg-slate-100 rounded"></div>
                                </div>
                                <div className="h-32 bg-slate-50 rounded border border-slate-100"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
