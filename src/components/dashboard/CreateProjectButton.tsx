"use client"

import { createProject } from "@/actions/projects"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Plus } from "lucide-react"

import { motion } from "framer-motion"

export function CreateProjectButton() {
    const [loading, setLoading] = useState(false)

    async function handleCreate() {
        setLoading(true)
        try {
            await createProject({
                name: "Untitled Project",
                jsonState: { pages: [{ elements: [] }] }, // Valid initial state
                description: "New Project"
            })
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <motion.button
            onClick={handleCreate}
            disabled={loading}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="group flex h-full min-h-[200px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/5 hover:bg-white/10 hover:border-accent-primary/50 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <div className="rounded-full bg-surface-elevated p-4 shadow-sm group-hover:scale-110 group-hover:shadow-accent-primary/20 transition-all duration-300 mb-3 border border-white/10">
                <Plus className="h-6 w-6 text-accent-primary" />
            </div>
            <span className="font-medium text-foreground">{loading ? "Creating..." : "Create New Project"}</span>
            <p className="text-xs text-muted-foreground mt-1">Start from scratch</p>
        </motion.button>
    )
}
