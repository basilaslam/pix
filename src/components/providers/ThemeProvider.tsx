"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// Since we are using React 19, we don't need to import ThemeProviderProps if type errors occur, 
// usually it's fine. But let's see. 
// "next-themes": "^0.4.4" (likely version or newer)

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
