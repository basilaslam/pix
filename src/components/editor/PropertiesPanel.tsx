"use client";

import { useStore } from "@/lib/store";
import { Trash2, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, ChevronDown } from "lucide-react";

export default function PropertiesPanel() {
    const {
        pages, currentPage, selection,
        updateElement, deleteElement, moveElementLayer
    } = useStore();

    const element = selection ? pages[currentPage].elements.find(el => el.id === selection) : null;

    if (!element) {
        return (
            <aside className="w-72 bg-white border-l border-gray-200 flex flex-col shrink-0 z-10 h-full">
                <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm gap-2 opacity-60">
                    <p>No selection</p>
                </div>
            </aside>
        );
    }

    const handleDelete = () => {
        if (selection) deleteElement(selection);
    };

    return (
        <aside className="w-72 bg-white border-l border-gray-200 flex flex-col shrink-0 z-10 h-full">
            <div className="h-12 border-b border-gray-200 flex justify-between items-center px-4 bg-gray-50">
                <span className="text-xs font-bold uppercase text-gray-500 tracking-wider">Properties</span>
                <button onClick={handleDelete} className="text-red-500 hover:bg-red-100 p-1 rounded transition">
                    <Trash2 size={16} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">

                {/* Layout */}
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase">Layout</label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {[
                            { label: "X", key: "x", val: element.x },
                            { label: "Y", key: "y", val: element.y },
                            { label: "W", key: "width", val: element.width },
                            { label: "H", key: "height", val: element.height },
                        ].map(({ label, key, val }) => (
                            <div key={key} className="bg-gray-50 p-2 rounded border flex justify-between items-center">
                                <span className="text-xs text-gray-400">{label}</span>
                                <input
                                    type="number"
                                    value={Math.round(val)}
                                    onChange={(e) => updateElement(element.id, { [key]: parseInt(e.target.value) || 0 })}
                                    className="w-16 text-right bg-transparent text-sm outline-none"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Text Properties */}
                {element.type === "text" && (
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Typography</label>
                            <select
                                value={element.fontFamily}
                                onChange={(e) => updateElement(element.id, { fontFamily: e.target.value })}
                                className="w-full mt-2 p-2 border rounded text-sm bg-white"
                            >
                                <option value="Inter">Inter</option>
                                <option value="Helvetica">Helvetica</option>
                                <option value="Times New Roman">Times New Roman</option>
                                <option value="Courier New">Courier New</option>
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <input
                                type="number"
                                value={element.fontSize}
                                onChange={(e) => updateElement(element.id, { fontSize: parseInt(e.target.value) || 12 })}
                                className="flex-1 border rounded p-2 text-sm"
                            />
                            <input
                                type="color"
                                value={element.color}
                                onChange={(e) => updateElement(element.id, { color: e.target.value })}
                                className="h-9 w-9 border rounded cursor-pointer p-0.5"
                            />
                        </div>

                        <div className="flex border rounded overflow-hidden">
                            <button
                                onClick={() => updateElement(element.id, { fontWeight: element.fontWeight === "bold" ? "normal" : "bold" })}
                                className={`flex-1 p-2 flex justify-center hover:bg-gray-50 ${element.fontWeight === "bold" ? "bg-indigo-100 text-indigo-600" : ""}`}
                            >
                                <Bold size={16} />
                            </button>
                            <button
                                onClick={() => updateElement(element.id, { fontStyle: element.fontStyle === "italic" ? "normal" : "italic" })}
                                className={`flex-1 p-2 flex justify-center hover:bg-gray-50 ${element.fontStyle === "italic" ? "bg-indigo-100 text-indigo-600" : ""}`}
                            >
                                <Italic size={16} />
                            </button>
                            <button
                                onClick={() => updateElement(element.id, { textDecoration: element.textDecoration === "underline" ? "none" : "underline" })}
                                className={`flex-1 p-2 flex justify-center hover:bg-gray-50 ${element.textDecoration === "underline" ? "bg-indigo-100 text-indigo-600" : ""}`}
                            >
                                <Underline size={16} />
                            </button>
                        </div>

                        <div className="flex border rounded overflow-hidden">
                            <button
                                onClick={() => updateElement(element.id, { textAlign: "left" })}
                                className={`flex-1 p-2 flex justify-center hover:bg-gray-50 ${element.textAlign === "left" ? "bg-indigo-100 text-indigo-600" : ""}`}
                            >
                                <AlignLeft size={16} />
                            </button>
                            <button
                                onClick={() => updateElement(element.id, { textAlign: "center" })}
                                className={`flex-1 p-2 flex justify-center hover:bg-gray-50 ${element.textAlign === "center" ? "bg-indigo-100 text-indigo-600" : ""}`}
                            >
                                <AlignCenter size={16} />
                            </button>
                            <button
                                onClick={() => updateElement(element.id, { textAlign: "right" })}
                                className={`flex-1 p-2 flex justify-center hover:bg-gray-50 ${element.textAlign === "right" ? "bg-indigo-100 text-indigo-600" : ""}`}
                            >
                                <AlignRight size={16} />
                            </button>
                        </div>
                    </div>
                )}

                {/* Image Properties */}
                {element.type === "image" && (
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Image Style</label>

                            {/* Opacity */}
                            <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">Opacity</span>
                                    <span className="text-gray-400">{Math.round((element.opacity || 1) * 100)}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="1" step="0.01"
                                    value={element.opacity ?? 1}
                                    onChange={(e) => updateElement(element.id, { opacity: parseFloat(e.target.value) })}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            {/* Rotation */}
                            <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">Rotation</span>
                                    <span className="text-gray-400">{element.rotation || 0}°</span>
                                </div>
                                <input
                                    type="range"
                                    min="0" max="360"
                                    value={element.rotation || 0}
                                    onChange={(e) => updateElement(element.id, { rotation: parseInt(e.target.value) })}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            {/* Corner Radius */}
                            <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">Radius</span>
                                    <span className="text-gray-400">{element.borderRadius || 0}px</span>
                                </div>
                                <input
                                    type="range" min="0" max="100"
                                    value={element.borderRadius || 0}
                                    onChange={(e) => updateElement(element.id, { borderRadius: parseInt(e.target.value) })}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            {/* Fit / Crop */}
                            <div className="mt-4">
                                <label className="text-xs font-semibold text-gray-500 mb-2 block">Crop / Fit</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => updateElement(element.id, { objectFit: "cover" })}
                                        className={`px-2 py-1.5 text-xs border rounded transition cursor-pointer ${element.objectFit === "cover" ? "bg-indigo-50 border-indigo-500 text-indigo-700 font-medium" : "bg-white hover:bg-gray-50 text-gray-600"}`}
                                    >
                                        Fill (Cover)
                                    </button>
                                    <button
                                        onClick={() => updateElement(element.id, { objectFit: "contain" })}
                                        className={`px-2 py-1.5 text-xs border rounded transition cursor-pointer ${element.objectFit === "contain" ? "bg-indigo-50 border-indigo-500 text-indigo-700 font-medium" : "bg-white hover:bg-gray-50 text-gray-600"}`}
                                    >
                                        Fit (Contain)
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Box Properties */}
                {element.type === "box" && (
                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-400 uppercase">Appearance</label>
                            <div className="mt-2 flex gap-2 items-center justify-between">
                                <span className="text-sm text-gray-600">Fill</span>
                                <input
                                    type="color"
                                    value={element.backgroundColor}
                                    onChange={(e) => updateElement(element.id, { backgroundColor: e.target.value })}
                                    className="h-8 w-8 border rounded cursor-pointer"
                                />
                            </div>
                            <div className="mt-2 flex gap-2 items-center justify-between">
                                <span className="text-sm text-gray-600">Border</span>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        value={element.borderWidth}
                                        onChange={(e) => updateElement(element.id, { borderWidth: parseInt(e.target.value) || 0 })}
                                        className="w-12 border p-1 rounded text-sm text-right"
                                    />
                                    <input
                                        type="color"
                                        value={element.borderColor}
                                        onChange={(e) => updateElement(element.id, { borderColor: e.target.value })}
                                        className="h-8 w-8 border rounded cursor-pointer"
                                    />
                                </div>
                            </div>
                            <div className="mt-2 text-sm">
                                <span className="text-gray-600 block mb-1">Corner Radius: {element.borderRadius}px</span>
                                <input
                                    type="range" min="0" max="50"
                                    value={element.borderRadius}
                                    onChange={(e) => updateElement(element.id, { borderRadius: parseInt(e.target.value) })}
                                    className="w-full cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Layer Controls */}
                <div className="pt-4 border-t">
                    <label className="text-xs font-bold text-gray-400 uppercase">Ordering</label>
                    <div className="flex gap-2 mt-2">
                        <button onClick={() => moveElementLayer(element.id, 'front')} className="flex-1 py-1 bg-white border rounded hover:bg-gray-50 text-xs text-gray-600">Bring Front</button>
                        <button onClick={() => moveElementLayer(element.id, 'back')} className="flex-1 py-1 bg-white border rounded hover:bg-gray-50 text-xs text-gray-600">Send Back</button>
                    </div>
                </div>

            </div>
        </aside>
    );
}
