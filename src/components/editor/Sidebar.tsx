"use client";

import { useStore } from "@/lib/store";
import { Plus } from "lucide-react";
import clsx from "clsx";

export default function Sidebar() {
    const { pages, currentPage, setCurrentPage, addPage } = useStore();

    return (
        <aside className="w-48 bg-white border-r border-gray-200 flex flex-col shrink-0 z-10 h-full">
            <div className="p-4 border-b">
                <button
                    onClick={addPage}
                    className="w-full flex items-center justify-center gap-2 border border-dashed border-gray-300 hover:border-indigo-500 hover:text-indigo-600 py-2 rounded text-sm text-gray-500 transition"
                >
                    <Plus size={14} /> Add Page
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {pages.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setCurrentPage(i)}
                        className={clsx(
                            "group relative p-2 rounded border cursor-pointer flex flex-col items-center gap-2 transition",
                            currentPage === i
                                ? "border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500"
                                : "border-gray-200 bg-gray-50 hover:bg-white"
                        )}
                    >
                        <div className="text-xs font-bold text-gray-500">Page {i + 1}</div>
                        <div className="w-12 h-16 bg-white border border-gray-300 shadow-sm"></div>
                    </div>
                ))}
            </div>
        </aside>
    );
}
