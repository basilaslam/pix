"use client"

import Link from "next/link"
import { FileText, MoreVertical, Calendar } from "lucide-react"
import { motion } from "framer-motion"

interface ProjectCardProps {
    project: {
        id: string
        name: string
        updatedAt: Date
        description?: string | null
    }
    // onDelete?: (id: string) => void
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Link href={`/editor/${project.id}`}>
            <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 80, damping: 20 }}
                className="group relative overflow-hidden rounded-xl border border-white/5 bg-surface/40 backdrop-blur-sm p-4 shadow-sm transition-colors hover:shadow-lg hover:shadow-accent-primary/10 hover:border-accent-primary/20 block"
            >
                {/* Thumbnail Placeholder */}
                <div className="aspect-video w-full rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors border border-white/5">
                    <FileText className="text-muted-foreground/50 w-12 h-12 group-hover:text-accent-primary/80 transition-colors" />
                </div>

                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h3 className="font-semibold leading-none tracking-tight text-foreground truncate group-hover:text-accent-primary transition-colors">{project.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {project.description || "No description"}
                        </p>
                    </div>
                    {/* Prevent Link navigation when clicking the menu button */}
                    <button
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                        className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all"
                    >
                        <MoreVertical size={16} />
                    </button>
                </div>

                <div className="mt-4 flex items-center text-xs text-muted-foreground">
                    <Calendar size={12} className="mr-1.5" />
                    <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                </div>
            </motion.div>
        </Link>
    )
}
