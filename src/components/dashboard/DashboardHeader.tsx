"use client"

import { useTheme } from "next-themes"
import { Sun, Moon, LogOut, User as UserIcon } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useModeAnimation, ThemeAnimationType } from "react-theme-switch-animation"
// import { signOut } from "next-auth/react" // Optional if we want client side signout, otherwise form action

interface DashboardHeaderProps {
    user: {
        name?: string | null
        email?: string | null
        image?: string | null
    }
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    // Using the animation library
    const { ref, toggleSwitchTheme } = useModeAnimation({
        animationType: ThemeAnimationType.CIRCLE,
        isDarkMode: theme === 'dark',
        onDarkModeChange: (isDark) => setTheme(isDark ? 'dark' : 'light'),
    })

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <header className="border-b border-white/5 bg-surface/60 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    {/* Logo placeholder or text */}
                    <div className="bg-primary/10 p-2 rounded-lg">
                        <div className="w-5 h-5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-sm" />
                    </div>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">Pix Dashboard</h1>
                </div>

                <div className="flex items-center gap-4">
                    {/* Theme Toggle */}
                    {mounted && (
                        <button
                            ref={ref}
                            onClick={toggleSwitchTheme}
                            className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground relative overflow-hidden"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    )}

                    <div className="h-6 w-px bg-border mx-1" />

                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium leading-none">{user.name || "User"}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>

                        {user.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={user.image} alt="Avatar" className="h-9 w-9 rounded-full ring-2 ring-border" />
                        ) : (
                            <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center ring-2 ring-border">
                                <UserIcon size={16} className="text-muted-foreground" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    )
}
