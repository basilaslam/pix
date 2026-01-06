"use client"

import { motion } from "framer-motion"

interface DashboardGridProps {
    children: React.ReactNode
}

export function DashboardGrid({ children }: DashboardGridProps) {
    return (
        <motion.div
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="show"
            variants={{
                hidden: { opacity: 0 },
                show: {
                    opacity: 1,
                    transition: {
                        staggerChildren: 0.1,
                        delayChildren: 0.2
                    }
                }
            }}
        >
            {children}
        </motion.div>
    )
}
