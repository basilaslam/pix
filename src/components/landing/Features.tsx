"use client";

import { motion } from "framer-motion";
import { Edit3, Database, Code, Zap } from "lucide-react";

export default function Features() {
    return (
        <section id="features" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4"
                    >
                        Everything you need to ship PDFs
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-slate-500"
                    >
                        From a simple drag-and-drop editor to a powerful rendering API, Pix handles the entire document lifecycle.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature 1: The Builder */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="col-span-1 md:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition group"
                    >
                        <div className="h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition">
                            <Edit3 size={20} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Visual WYSIWYG Editor</h3>
                        <p className="text-slate-500 mb-6">
                            Drag text, images, tables, and shapes onto an A4 canvas. Align with magnetic grids. What you see is exactly what you export.
                        </p>
                        <div className="bg-slate-50 rounded-lg border border-slate-100 p-4 h-32 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-50"></div>
                            <div className="bg-white shadow-sm border border-slate-200 px-4 py-2 rounded text-sm text-slate-600 z-10">
                                Invoice #001
                            </div>
                        </div>
                    </motion.div>

                    {/* Feature 2: Data Binding */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition group"
                    >
                        <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition">
                            <Database size={20} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Dynamic Variables</h3>
                        <p className="text-slate-500">
                            Inject data dynamically. Use <code className="bg-slate-100 px-1 py-0.5 rounded text-xs text-slate-700">{"{{customer_name}}"}</code> syntax to personalize standard templates automatically.
                        </p>
                    </motion.div>

                    {/* Feature 3: Export Code */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition group"
                    >
                        <div className="h-10 w-10 bg-cyan-100 rounded-lg flex items-center justify-center text-cyan-600 mb-4 group-hover:scale-110 transition">
                            <Code size={20} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">React Export</h3>
                        <p className="text-slate-500">
                            Don&apos;t want our hosting? Fine. Export the design as clean <code className="bg-slate-100 px-1 py-0.5 rounded text-xs text-slate-700">@react-pdf/renderer</code> JSX code and run it yourself.
                        </p>
                    </motion.div>

                    {/* Feature 4: API (Big Card) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="col-span-1 md:col-span-2 bg-slate-900 rounded-2xl p-8 border border-slate-800 shadow-sm hover:shadow-md transition relative overflow-hidden group"
                    >
                        <div className="relative z-10">
                            <div className="h-10 w-10 bg-slate-800 rounded-lg flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition">
                                <Zap size={20} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-white">Headless Generation API</h3>
                            <p className="text-slate-400 max-w-md">
                                Send JSON data to our API endpoint and get a PDF URL back in milliseconds. Perfect for bulk invoice generation.
                            </p>
                        </div>
                        {/* Fake Code Background */}
                        <div className="absolute top-8 right-0 w-1/2 opacity-20 font-mono text-xs text-indigo-300 pointer-events-none select-none">
                            <div className="bg-slate-800 p-4 rounded-tl-xl border-l border-t border-slate-700">
                                POST /api/v1/generate<br />
                                {"{"}<br />
                                &nbsp;&nbsp;&quot;template&quot;: &quot;inv_001&quot;,<br />
                                &nbsp;&nbsp;&quot;data&quot;: {"{ \"total\": \"$500\" }"}<br />
                                {"}"}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
