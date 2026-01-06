import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import Editor from "@/components/editor/Editor"

interface EditorPageProps {
    params: Promise<{
        projectId: string
    }>
}

export default async function EditorPage({ params }: EditorPageProps) {
    const session = await auth()

    if (!session?.user) {
        redirect("/api/auth/signin")
    }

    const { projectId } = await params

    const project = await db.project.findUnique({
        where: {
            id: projectId
        }
    })

    if (!project || project.userId !== session.user.id) {
        return <div className="p-8 text-center">Project not found or unauthorized</div>
    }

    return (
        <Editor projectId={project.id} initialData={project.jsonState} user={session.user} />
    )
}
