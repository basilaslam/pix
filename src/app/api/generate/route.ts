import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { renderToStream } from "@react-pdf/renderer";
import React from "react";
import { PDFRenderer } from "@/components/editor/PDFRenderer";
import { Page } from "@/lib/types";

export async function POST(req: Request) {
    try {
        const session = await auth();
        // Optional: Require auth for generation to prevent abuse, or leave public if that's the use case.
        // For now, let's require auth consistent with other endpoints.
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { pages } = body;

        if (!pages || !Array.isArray(pages)) {
            return new NextResponse("Invalid pages data", { status: 400 });
        }

        const stream = await renderToStream(<PDFRenderer pages={ pages as Page[]} />);

        return new NextResponse(stream as unknown as BodyInit, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": 'attachment; filename="generated.pdf"',
            },
        });
    } catch (error) {
        console.error("[GENERATE_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
