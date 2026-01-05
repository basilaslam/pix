import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function Developers() {
    return (
        <section id="developers" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1">
                    <h2 className="text-3xl font-bold tracking-tight mb-6 text-slate-900">
                        Designed for Developers,<br />Loved by Designers
                    </h2>
                    <div className="space-y-6">
                        <FeatureItem
                            title="Clean Code Export"
                            description="No messy iframe HTML. We generate clean, component-based React code."
                        />
                        <FeatureItem
                            title="Type-Safe"
                            description="Compatible with TypeScript projects out of the box."
                        />
                        <FeatureItem
                            title="Zero Config"
                            description="Works with any Stack: Next.js, Remix, Node, Python, or Go."
                        />
                    </div>
                    <div className="mt-10">
                        <Link
                            href="#"
                            className="text-indigo-600 font-medium hover:text-indigo-700 flex items-center gap-2"
                        >
                            Read the API Docs <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Code Block Visual */}
                <div className="flex-1 w-full max-w-lg">
                    <div className="rounded-xl bg-slate-900 shadow-2xl overflow-hidden ring-1 ring-white/10">
                        <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <div className="ml-2 text-xs text-slate-400 font-mono">InvoiceDocument.jsx</div>
                        </div>
                        <div className="p-6 overflow-x-auto">
                            <pre className="font-mono text-sm leading-6 text-white">
                                <span className="text-purple-400">import</span> <span className="text-blue-400">{"{"}</span> <span className="text-yellow-200">Page</span>, <span className="text-yellow-200">Text</span>, <span className="text-yellow-200">View</span> <span className="text-blue-400">{"}"}</span> <span className="text-purple-400">from</span> <span className="text-green-400">&apos;@react-pdf/renderer&apos;</span>;
                                {"\n\n"}
                                <span className="text-purple-400">const</span> <span className="text-yellow-200">MyDoc</span> <span className="text-blue-400">=</span> <span className="text-blue-400">()</span> <span className="text-blue-400">=&gt;</span> (
                                {"\n"}  <span className="text-blue-400">&lt;</span><span className="text-yellow-200">Document</span><span className="text-blue-400">&gt;</span>
                                {"\n"}    <span className="text-blue-400">&lt;</span><span className="text-yellow-200">Page</span> <span className="text-sky-300">size</span>=<span className="text-green-400">&quot;A4&quot;</span> <span className="text-sky-300">style</span>=<span className="text-blue-400">{"{"}</span><span className="text-yellow-200">styles</span>.<span className="text-blue-300">page</span><span className="text-blue-400">{"}"}</span><span className="text-blue-400">&gt;</span>
                                {"\n"}      <span className="text-blue-400">&lt;</span><span className="text-yellow-200">View</span> <span className="text-sky-300">style</span>=<span className="text-blue-400">{"{"}</span><span className="text-yellow-200">styles</span>.<span className="text-blue-300">header</span><span className="text-blue-400">{"}"}</span><span className="text-blue-400">&gt;</span>
                                {"\n"}        <span className="text-blue-400">&lt;</span><span className="text-yellow-200">Text</span><span className="text-blue-400">&gt;</span>Pix Generated PDF<span className="text-blue-400">&lt;/</span><span className="text-yellow-200">Text</span><span className="text-blue-400">&gt;</span>
                                {"\n"}      <span className="text-blue-400">&lt;/</span><span className="text-yellow-200">View</span><span className="text-blue-400">&gt;</span>
                                {"\n"}      <span className="text-gray-500">// Elements are absolute positioned</span>
                                {"\n"}      <span className="text-blue-400">&lt;</span><span className="text-yellow-200">View</span> <span className="text-sky-300">style</span>=<span className="text-blue-400">{"{{"}</span> <span className="text-blue-300">top</span>: <span className="text-green-400">100</span>, <span className="text-blue-300">left</span>: <span className="text-green-400">20</span> <span className="text-blue-400">{"}}"}</span><span className="text-blue-400">/&gt;</span>
                                {"\n"}    <span className="text-blue-400">&lt;/</span><span className="text-yellow-200">Page</span><span className="text-blue-400">&gt;</span>
                                {"\n"}  <span className="text-blue-400">&lt;/</span><span className="text-yellow-200">Document</span><span className="text-blue-400">&gt;</span>
                                {"\n"});
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeatureItem({ title, description }: { title: string; description: string }) {
    return (
        <div className="flex gap-4">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 mt-1">
                <Check size={14} strokeWidth={3} />
            </div>
            <div>
                <h4 className="font-semibold text-slate-900">{title}</h4>
                <p className="text-slate-500 text-sm mt-1">{description}</p>
            </div>
        </div>
    );
}
