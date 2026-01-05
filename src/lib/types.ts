export type ElementType = "text" | "box" | "image" | "table";

export interface BaseElement {
    id: number;
    type: ElementType;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation?: number;
    opacity?: number;
}

export interface TextElement extends BaseElement {
    type: "text";
    content: string;
    fontSize: number;
    fontFamily: string;
    color: string;
    fontWeight?: "normal" | "bold";
    fontStyle?: "normal" | "italic";
    textDecoration?: "none" | "underline";
    textAlign?: "left" | "center" | "right";
    lineHeight?: number;
}

export interface BoxElement extends BaseElement {
    type: "box";
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    borderRadius: number;
}

export interface ImageElement extends BaseElement {
    type: "image";
    src: string;
    borderRadius?: number;
    objectFit?: "cover" | "contain";
}

export interface TableElement extends BaseElement {
    type: "table";
    rows: number;
    cols: number;
    hasHeader: boolean;
    borderColor: string;
    borderWidth: number;
    cellPadding: number;
}

export type PixElement = TextElement | BoxElement | ImageElement | TableElement;

export interface Page {
    elements: PixElement[];
}

export interface ProjectState {
    pages: Page[];
    currentPage: number;
    selection: number | null; // ID of selected element
    editingId: number | null; // ID of element being edited (text)
    zoom: number;
}
