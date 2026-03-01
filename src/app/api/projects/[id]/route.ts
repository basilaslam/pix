import { auth } from "@/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { id } = await params;

        const project = await db.project.findUnique({
            where: {
                id: id,
                userId: session.user.id,
            },
        });

        if (!project) {
            return new NextResponse("Not Found", { status: 404 });
        }

        return NextResponse.json(project);
    } catch (error) {
        console.error("[PROJECT_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { id } = await params;
        const body = await req.json();
        const { name, description, jsonState } = body;

        const project = await db.project.findUnique({
            where: {
                id: id,
                userId: session.user.id,
            },
        });

        if (!project) {
            return new NextResponse("Not Found", { status: 404 });
        }

        const updatedProject = await db.project.update({
            where: {
                id: id,
            },
            data: {
                name,
                description,
                jsonState,
            },
        });

        return NextResponse.json(updatedProject);
    } catch (error) {
        console.error("[PROJECT_PATCH]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { id } = await params;

        const project = await db.project.findUnique({
            where: {
                id: id,
                userId: session.user.id,
            },
        });

        if (!project) {
            return new NextResponse("Not Found", { status: 404 });
        }

        await db.project.delete({
            where: {
                id: id,
            },
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("[PROJECT_DELETE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
