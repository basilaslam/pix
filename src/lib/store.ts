import { create } from "zustand";
import { Page, PixElement, ProjectState } from "./types";

interface EditorActions {
    setPages: (pages: Page[]) => void;
    setCurrentPage: (index: number) => void;
    addPage: () => void;

    selectElement: (id: number | null) => void;
    setEditingId: (id: number | null) => void;
    setZoom: (zoom: number) => void;

    addElement: (element: PixElement) => void;
    updateElement: (id: number, updates: Partial<PixElement>) => void;
    deleteElement: (id: number) => void;

    // Layout ops
    moveElementLayer: (id: number, direction: "front" | "back") => void;
    duplicateElement: (id: number) => void;
    loadProject: (project: Partial<ProjectState>) => void;

    // History
    saveHistory: () => void;
    undo: () => void;
    redo: () => void;
}

interface HistoryState {
    past: Page[][];
    future: Page[][];
}

type StoreState = ProjectState & EditorActions & { history: HistoryState };

const MAX_HISTORY = 50;

import { persist } from "zustand/middleware";

export const useStore = create<StoreState>()(
    persist(
        (set, get) => ({
            pages: [{ elements: [] }],
            currentPage: 0,
            selection: null,
            editingId: null,
            zoom: 1,

            history: {
                past: [],
                future: [],
            },

            setPages: (pages) => set({ pages }),
            setCurrentPage: (index) => set({ currentPage: index, selection: null, editingId: null }),

            addPage: () => {
                const { pages, saveHistory } = get();
                saveHistory();
                set({
                    pages: [...pages, { elements: [] }],
                    currentPage: pages.length
                });
            },

            selectElement: (id) => set({ selection: id }),
            setEditingId: (id) => set({ editingId: id }),
            setZoom: (zoom) => set({ zoom: Math.max(0.2, Math.min(3, zoom)) }),

            addElement: (element) => {
                const { pages, currentPage, saveHistory } = get();
                saveHistory();
                const newPages = [...pages];
                newPages[currentPage] = {
                    ...newPages[currentPage],
                    elements: [...newPages[currentPage].elements, element],
                };
                set({ pages: newPages, selection: element.id });
            },

            updateElement: (id, updates) => {
                const { pages, currentPage } = get();
                // complex objects usually passed by reference in JS but we need immutability for React
                const newPages = [...pages];
                const newElements = newPages[currentPage].elements.map(el =>
                    el.id === id ? { ...el, ...updates } : el
                );
                newPages[currentPage] = { ...newPages[currentPage], elements: newElements as PixElement[] };
                set({ pages: newPages });
            },

            deleteElement: (id) => {
                const { pages, currentPage, saveHistory } = get();
                saveHistory();
                const newPages = [...pages];
                newPages[currentPage] = {
                    ...newPages[currentPage],
                    elements: newPages[currentPage].elements.filter(el => el.id !== id),
                };
                set({ pages: newPages, selection: null });
            },

            moveElementLayer: (id, direction) => {
                const { pages, currentPage, saveHistory } = get();
                saveHistory();
                const newPages = [...pages];
                const elements = [...newPages[currentPage].elements];
                const idx = elements.findIndex(el => el.id === id);
                if (idx === -1) return;

                const [item] = elements.splice(idx, 1);
                if (direction === "front") {
                    elements.push(item);
                } else {
                    elements.unshift(item);
                }

                newPages[currentPage] = { ...newPages[currentPage], elements };
                set({ pages: newPages });
            },

            duplicateElement: (id) => {
                const { pages, currentPage, saveHistory } = get();
                saveHistory();
                const newPages = [...pages];
                const elementToClone = newPages[currentPage].elements.find(el => el.id === id);

                if (elementToClone) {
                    const clonedElement = {
                        ...elementToClone,
                        id: Date.now(),
                        x: elementToClone.x + 20,
                        y: elementToClone.y + 20 // Offset slightly
                    };

                    newPages[currentPage] = {
                        ...newPages[currentPage],
                        elements: [...newPages[currentPage].elements, clonedElement]
                    };

                    set({ pages: newPages, selection: clonedElement.id });
                }
            },

            loadProject: (project: Partial<ProjectState>) => {
                set({
                    pages: project.pages || [{ elements: [] }],
                    currentPage: 0,
                    selection: null,
                    editingId: null,
                    history: { past: [], future: [] }
                });
            },

            saveHistory: () => {
                const { pages, history } = get();
                // Limit history
                const past = [...history.past, JSON.parse(JSON.stringify(pages))]; // Deep copy
                if (past.length > MAX_HISTORY) past.shift();

                set({
                    history: {
                        past,
                        future: [],
                    },
                });
            },

            undo: () => {
                const { history, pages } = get();
                if (history.past.length === 0) return;

                const previous = history.past[history.past.length - 1];
                const newPast = history.past.slice(0, -1);

                set({
                    pages: previous,
                    history: {
                        past: newPast,
                        future: [pages, ...history.future],
                    },
                });
            },

            redo: () => {
                const { history, pages } = get();
                if (history.future.length === 0) return;

                const next = history.future[0];
                const newFuture = history.future.slice(1);

                set({
                    pages: next,
                    history: {
                        past: [...history.past, pages],
                        future: newFuture,
                    },
                });
            },
        }),
        {
            name: "pix_project",
            partialize: (state) => ({ pages: state.pages }), // Only persist pages
        }
    )
);
