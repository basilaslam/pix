"use client";

import { PixElement } from "@/lib/types";
import { useStore } from "@/lib/store";
import { Rnd } from "react-rnd";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

export default function CanvasElement({ element }: { element: PixElement }) {
    const {
        selection, selectElement,
        updateElement, editingId, setEditingId
    } = useStore();

    const isSelected = selection === element.id;
    const isEditing = editingId === element.id;

    const textRef = useRef<HTMLDivElement>(null);

    // Focus text on edit
    useEffect(() => {
        if (isEditing && textRef.current) {
            textRef.current.focus();
            // Select all text
            const range = document.createRange();
            range.selectNodeContents(textRef.current);
            const sel = window.getSelection();
            sel?.removeAllRanges();
            sel?.addRange(range);
        }
    }, [isEditing]);

    const handleBlur = () => {
        if (isEditing && textRef.current) {
            updateElement(element.id, { content: textRef.current.innerText });
            setEditingId(null);
        }
    };

    const RenderContent = () => {
        const commonStyle = {
            transform: `rotate(${element.rotation || 0}deg)`,
            width: "100%",
            height: "100%",
        };

        switch (element.type) {
            case "text":
                return (
                    <div
                        ref={textRef}
                        contentEditable={isEditing}
                        suppressContentEditableWarning
                        onBlur={handleBlur}
                        onKeyDown={(e) => {
                            e.stopPropagation();
                        }}
                        style={{
                            ...commonStyle,
                            fontSize: element.fontSize,
                            fontFamily: element.fontFamily,
                            color: element.color,
                            fontWeight: element.fontWeight ?? "normal",
                            fontStyle: element.fontStyle ?? "normal",
                            textDecoration: element.textDecoration ?? "none",
                            textAlign: element.textAlign ?? "left",
                            whiteSpace: "pre-wrap",
                            outline: "none",
                            cursor: isEditing ? "text" : "move"
                        }}
                    >
                        {element.content}
                    </div>
                );
            case "box":
                return (
                    <div
                        style={{
                            ...commonStyle,
                            backgroundColor: element.backgroundColor,
                            borderColor: element.borderColor,
                            borderWidth: element.borderWidth,
                            borderStyle: "solid",
                            borderRadius: element.borderRadius
                        }}
                    />
                );
            case "image":
                return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={element.src}
                        alt=""
                        style={{
                            ...commonStyle,
                            objectFit: element.objectFit,
                            borderRadius: element.borderRadius,
                            opacity: element.opacity,
                            pointerEvents: "none"
                        }}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <Rnd
            position={{ x: element.x, y: element.y }}
            size={{ width: element.width, height: element.height }}
            onDragStop={(e, d) => {
                updateElement(element.id, { x: d.x, y: d.y });
            }}
            onResizeStop={(e, direction, ref, delta, position) => {
                updateElement(element.id, {
                    width: parseInt(ref.style.width),
                    height: parseInt(ref.style.height),
                    ...position,
                });
            }}
            onMouseDown={(e) => {
                e.stopPropagation();
                selectElement(element.id);
            }}
            disableDragging={isEditing} // Disable drag when text editing
            enableResizing={isSelected && !isEditing}
            bounds="parent"
            className={clsx(
                "group",
                isSelected && !isEditing ? "ring-2 ring-indigo-600" : "hover:ring-1 hover:ring-indigo-300 hover:ring-dashed",
                isEditing && "ring-2 ring-indigo-600 bg-white/50 z-50"
            )}
            onDoubleClick={(e: React.MouseEvent) => {
                if (element.type === "text") {
                    e.stopPropagation();
                    setEditingId(element.id);
                }
            }}
        >
            <div className="w-full h-full">
                {RenderContent()}
            </div>
        </Rnd>
    );
}
