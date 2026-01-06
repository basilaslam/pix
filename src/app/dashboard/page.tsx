import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { getProjects } from "@/actions/projects"
import { DashboardHeader } from "@/components/dashboard/DashboardHeader"
import { ProjectCard } from "@/components/dashboard/ProjectCard"
import { CreateProjectButton } from "@/components/dashboard/CreateProjectButton"
import { DashboardGrid } from "@/components/dashboard/DashboardGrid"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
    const session = await auth()

    if (!session?.user) {
        redirect("/api/auth/signin")
    }

    const projects = await getProjects()

    return (
        <div className="min-h-screen bg-background">
            <DashboardHeader user={session.user} />

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Projects</h2>
                    <p className="mt-1 text-muted-foreground">Manage and edit your creative works.</p>
                </div>

                <DashboardGrid>
                    <CreateProjectButton />

                    {projects.map((project: any) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </DashboardGrid>
            </main>
        </div>
    );
}
