"use client";

import { useStore } from "@/lib/store";
import CanvasElement from "./CanvasElement";
import { useEffect } from "react";

const A4_WIDTH = 595;
const A4_HEIGHT = 842;

export default function Canvas() {
    const { pages, currentPage, zoom, selectElement, setEditingId, updateElement } = useStore();
    const elements = pages[currentPage]?.elements || [];

    // Handle delete key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Logic handled in global listener or here?
            // Legacy code had global listener.
        };
        // We'll let global listener in layout handle common shortcuts if needed, 
        // or store hooks.
    }, []);

    return (
        <main
            className="flex-1 overflow-auto bg-gray-100 flex justify-center p-10 relative scrollbar-thin"
            onClick={() => {
                selectElement(null);
                setEditingId(null);
            }}
        >
            <div
                className="relative bg-white shadow-lg transition-transform origin-top select-none"
                style={{
                    width: A4_WIDTH,
                    height: A4_HEIGHT,
                    transform: `scale(${zoom})`,
                    backgroundImage: "linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)",
                    backgroundSize: "20px 20px"
                }}
                onClick={(e) => e.stopPropagation()} // Prevent deselect when clicking on canvas area itself? No, clicking blank canvas should deselect?
            // Actually clicking blank canvas usually deselects. 
            // My main onClick handles it.
            // But clicking inside Rnd (handled in CanvasElement) stops propagation.
            // So clicking empty space on canvas deselects. Correct.
            >
                {elements.map((el) => (
                    <CanvasElement key={el.id} element={el} />
                ))}
            </div>
        </main>
    );
}
