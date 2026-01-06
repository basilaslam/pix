"use server"

import { auth } from "@/auth"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function getProjects() {
    const session = await auth()

    if (!session?.user?.id) {
        return []
    }

    try {
        const projects = await db.project.findMany({
            where: {
                userId: session.user.id
            },
            orderBy: {
                updatedAt: 'desc'
            }
        })
        return projects
    } catch (error) {
        console.error("Failed to fetch projects:", error)
        return []
    }
}

export async function createProject(data: { name: string; description?: string; jsonState: any }) {
    const session = await auth()

    if (!session?.user?.id) {
        throw new Error("Unauthorized")
    }

    try {
        const project = await db.project.create({
            data: {
                name: data.name,
                description: data.description,
                jsonState: data.jsonState,
                userId: session.user.id,
            }
        })

        revalidatePath("/dashboard")
        return project
    } catch (error) {
        console.error("Failed to create project:", error)
        throw new Error("Failed to create project")
    }
}

export async function updateProject(id: string, data: { name?: string; description?: string; jsonState?: any }) {
    const session = await auth()

    if (!session?.user?.id) {
        throw new Error("Unauthorized")
    }

    try {
        const existingProject = await db.project.findUnique({
            where: { id }
        })

        if (!existingProject || existingProject.userId !== session.user.id) {
            throw new Error("Unauthorized")
        }

        const project = await db.project.update({
            where: { id },
            data: {
                ...data,
                // Ensure jsonState is passed as InputJsonValue if needed, but 'any' usually works with Prisma Json
            }
        })

        revalidatePath("/dashboard")
        return project
    } catch (error) {
        console.error("Failed to update project:", error)
        throw new Error("Failed to update project")
    }
}

export async function deleteProject(id: string) {
    const session = await auth()

    if (!session?.user?.id) {
        throw new Error("Unauthorized")
    }

    try {
        const existingProject = await db.project.findUnique({
            where: { id }
        })

        if (!existingProject || existingProject.userId !== session.user.id) {
            throw new Error("Unauthorized")
        }

        await db.project.delete({
            where: { id }
        })

        revalidatePath("/dashboard")
        return true
    } catch (error) {
        console.error("Failed to delete project:", error)
        throw new Error("Failed to delete project")
    }
}
