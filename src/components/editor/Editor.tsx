"use client";

import { useStore } from "@/lib/store";
import EditorHeader from "@/components/editor/EditorHeader";
import Sidebar from "@/components/editor/Sidebar";
import PropertiesPanel from "@/components/editor/PropertiesPanel";
import Canvas from "@/components/editor/Canvas";
import { useEffect, useState, useCallback } from "react";
import { updateProject } from "@/actions/projects";
import { Page } from "@/lib/types"; // Make sure types are exported or inferred

interface EditorProps {
    projectId: string;
    initialData?: any;
}

export default function Editor({ projectId, initialData }: EditorProps) {
    const {
        undo, redo, deleteElement, selection,
        duplicateElement, updateElement, pages, currentPage, loadProject
    } = useStore();

    const [saving, setSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    // Hydrate state on mount
    useEffect(() => {
        if (initialData) {
            const pagesData = initialData.pages ||
                (Array.isArray(initialData) ? initialData : null);

            if (pagesData && Array.isArray(pagesData)) {
                loadProject({ pages: pagesData });
            } else {
                // Fallback / Repair if data is corrupted
                loadProject({ pages: [{ elements: [] }] });
            }
        }
    }, [initialData, loadProject]);

    // Auto-save logic
    useEffect(() => {
        const timeout = setTimeout(async () => {
            setSaving(true);
            try {
                await updateProject(projectId, {
                    jsonState: { pages }
                });
                setLastSaved(new Date());
            } catch (error) {
                console.error("Auto-save failed:", error);
            } finally {
                setSaving(false);
            }
        }, 10000); // 10 seconds debounce

        return () => clearTimeout(timeout);
    }, [pages, projectId]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            // Ignore if typing in an input
            if (target.tagName === "INPUT" || target.isContentEditable) {
                return;
            }

            // Deletion
            if (e.key === "Delete" || e.key === "Backspace") {
                if (selection) deleteElement(selection);
            }

            // Undo/Redo
            if ((e.metaKey || e.ctrlKey) && e.key === "z") {
                e.preventDefault();
                if (e.shiftKey) {
                    redo();
                } else {
                    undo();
                }
            }

            // Duplicate: Cmd + D
            if ((e.metaKey || e.ctrlKey) && e.key === "d") {
                e.preventDefault();
                if (selection) duplicateElement(selection);
            }

            if (selection) {
                const selectedElement = pages[currentPage].elements.find(el => el.id === selection);
                if (!selectedElement) return;

                // Styling: Cmd + B/I/U (Only for Text)
                if (selectedElement.type === "text") {
                    if ((e.metaKey || e.ctrlKey) && e.key === "b") {
                        e.preventDefault();
                        updateElement(selection, { fontWeight: selectedElement.fontWeight === "bold" ? "normal" : "bold" });
                    }
                    if ((e.metaKey || e.ctrlKey) && e.key === "i") {
                        e.preventDefault();
                        updateElement(selection, { fontStyle: selectedElement.fontStyle === "italic" ? "normal" : "italic" });
                    }
                    if ((e.metaKey || e.ctrlKey) && e.key === "u") {
                        e.preventDefault();
                        updateElement(selection, { textDecoration: selectedElement.textDecoration === "underline" ? "none" : "underline" });
                    }
                }

                // Movement: Arrow Keys
                const step = e.shiftKey ? 10 : 1;
                if (e.key === "ArrowUp") {
                    e.preventDefault();
                    updateElement(selection, { y: selectedElement.y - step });
                }
                if (e.key === "ArrowDown") {
                    e.preventDefault();
                    updateElement(selection, { y: selectedElement.y + step });
                }
                if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    updateElement(selection, { x: selectedElement.x - step });
                }
                if (e.key === "ArrowRight") {
                    e.preventDefault();
                    updateElement(selection, { x: selectedElement.x + step });
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [undo, redo, deleteElement, selection, duplicateElement, updateElement, pages, currentPage]);

    return (
        <div className="h-screen flex flex-col overflow-hidden text-slate-800 bg-white">
            <EditorHeader />

            {/* Saving Indicator Overlay or Integrated in Header (Ideally pass props to Header) */}
            <div className="absolute top-4 right-4 z-50 text-xs font-mono bg-black/80 text-white px-2 py-1 rounded pointer-events-none opacity-50">
                {saving ? "Saving..." : lastSaved ? `Saved ${lastSaved.toLocaleTimeString()}` : "Ready"}
            </div>

            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <Canvas />
                <PropertiesPanel />
            </div>
        </div>
    );
}