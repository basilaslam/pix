"use client";

import { useStore } from "@/lib/store";
import { Undo, Redo, Type, Square, Image as ImageIcon, Table as TableIcon, Download, Save, FolderOpen } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { PDFRenderer } from "./PDFRenderer";

interface EditorHeaderProps {
    onSave?: () => void;
    isSaving?: boolean;
}

export default function EditorHeader({ onSave, isSaving }: EditorHeaderProps) {
    const {
        undo, redo, history,
        addElement, addPage,
        pages, loadProject
    } = useStore();

    const fileInputRef = useRef<HTMLInputElement>(null);
    const projectInputRef = useRef<HTMLInputElement>(null);
    const [showCode, setShowCode] = useState(false);
    const [showExport, setShowExport] = useState(false);

    // Tools
    const handleAddText = () => {
        addElement({
            id: Date.now(), type: "text", x: 50, y: 50, width: 200, height: 40,
            content: "Double click to edit", fontSize: 20, color: "#000000",
            fontFamily: "Inter", textAlign: "left"
        });
    };

    const handleAddBox = () => {
        addElement({
            id: Date.now(), type: "box", x: 100, y: 100, width: 100, height: 100,
            backgroundColor: "#cbd5e1", borderColor: "#94a3b8", borderWidth: 1, borderRadius: 0
        });
    };

    const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                addElement({
                    id: Date.now(), type: "image", x: 50, y: 50, width: 200, height: 200,
                    src: ev.target?.result as string, rotation: 0, opacity: 1, borderRadius: 0, objectFit: "cover"
                });
            };
            reader.readAsDataURL(file);
        }
    };

    // Save & Load
    const handleSave = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ pages }));
        const a = document.createElement('a');
        a.href = dataStr;
        a.download = "design.pix";
        a.click();
    };

    const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(ev.target?.result as string);
                loadProject(parsed);
            } catch (err) {
                alert("Invalid .pix file");
            }
        };
        reader.readAsText(file);
    };

    return (
        <>
            <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50 shadow-sm shrink-0">
                <div className="flex items-center gap-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-indigo-600 text-white font-bold px-2 py-1 rounded text-sm">Pix Pro</div>
                    </Link>
                    <div className="h-6 w-px bg-gray-300"></div>

                    {/* History Controls */}
                    <div className="flex gap-1">
                        <button onClick={undo} disabled={history.past.length === 0} className="p-2 hover:bg-gray-100 rounded text-gray-600 disabled:opacity-30 transition cursor-pointer" title="Undo">
                            <Undo size={18} />
                        </button>
                        <button onClick={redo} disabled={history.future.length === 0} className="p-2 hover:bg-gray-100 rounded text-gray-600 disabled:opacity-30 transition cursor-pointer" title="Redo">
                            <Redo size={18} />
                        </button>
                    </div>
                </div>

                {/* Tool Actions */}
                <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                    <button onClick={handleAddText} className="p-2 hover:bg-white rounded text-gray-700 transition cursor-pointer" title="Add Text">
                        <Type size={18} />
                    </button>
                    <button onClick={handleAddBox} className="p-2 hover:bg-white rounded text-gray-700 transition cursor-pointer" title="Add Shape">
                        <Square size={18} />
                    </button>
                    <label className="p-2 hover:bg-white rounded text-gray-700 transition cursor-pointer" title="Add Image">
                        <ImageIcon size={18} />
                        <input type="file" className="hidden" accept="image/*" onChange={handleAddImage} ref={fileInputRef} />
                    </label>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={() => setShowCode(!showCode)} className={`text-xs font-semibold px-3 py-1.5 rounded border transition cursor-pointer ${showCode ? "bg-slate-100 border-slate-300" : "border-transparent hover:bg-slate-50"}`}>
                        <Code size={14} className="inline mr-1" /> {showCode ? "Hide Code" : "Show Code"}
                    </button>

                    <label className="text-xs font-semibold text-gray-600 hover:text-indigo-600 flex items-center gap-1 cursor-pointer">
                        <FolderOpen size={14} /> Open
                        <input type="file" className="hidden" accept=".pix,.json" onChange={handleLoad} ref={projectInputRef} />
                    </label>

                    <button onClick={onSave} disabled={isSaving} className="text-xs font-semibold text-gray-600 hover:text-indigo-600 flex items-center gap-1 cursor-pointer disabled:opacity-50">
                        <Save size={14} /> {isSaving ? "Saving..." : "Save"}
                    </button>

                    <button onClick={() => setShowExport(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm font-medium shadow-md transition cursor-pointer">
                        <Download size={16} /> Export
                    </button>
                </div>
            </header>

            {/* Code View Panel */}
            {showCode && (
                <div className="absolute right-72 top-14 bottom-0 w-96 bg-slate-900 z-40 border-l border-slate-700 shadow-2xl overflow-hidden flex flex-col">
                    <div className="p-3 bg-slate-800 border-b border-slate-700 flex justify-between items-center text-white">
                        <span className="text-xs font-bold font-mono">React PDF Code</span>
                    </div>
                    <div className="flex-1 overflow-auto p-4">
                        <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap select-all">
                            {generateReactPdfCode(pages)}
                        </pre>
                    </div>
                </div>
            )}

            {/* Export Modal */}
            {showExport && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
                        <h2 className="text-xl font-bold mb-4">Export Design</h2>
                        <div className="space-y-4">
                            <PDFDownloadLink
                                document={<PDFRenderer pages={pages} />}
                                fileName="design.pdf"
                                className="w-full flex items-center justify-between p-4 border rounded-lg hover:border-indigo-500 hover:bg-indigo-50 group cursor-pointer transition no-underline text-inherit"
                            >
                                {({ loading }) => (
                                    <>
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                                                <FileType size={20} />
                                            </div>
                                            <div className="text-left">
                                                <div className="font-semibold text-slate-900">
                                                    {loading ? "Generating PDF..." : "Download PDF"}
                                                </div>
                                                <div className="text-xs text-slate-500">Standard PDF Document</div>
                                            </div>
                                        </div>
                                        <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 text-indigo-500 transition" />
                                    </>
                                )}
                            </PDFDownloadLink>

                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(generateReactPdfCode(pages));
                                    alert("Code copied to clipboard!");
                                }}
                                className="w-full flex items-center justify-between p-4 border rounded-lg hover:border-indigo-500 hover:bg-indigo-50 group cursor-pointer transition"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                        <Code size={20} />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-semibold text-slate-900">Copy React Code</div>
                                        <div className="text-xs text-slate-500">Component for @react-pdf/renderer</div>
                                    </div>
                                </div>
                                <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 text-indigo-500 transition" />
                            </button>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <button onClick={() => setShowExport(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded cursor-pointer">Close</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

import { generateReactPdfCode } from "@/lib/code-generator";
import { useState } from "react";
import { Code, ArrowRight, FileType } from "lucide-react";
