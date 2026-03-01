"use client";

import Link from "next/link";
import { Command } from "lucide-react";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (

        <motion.nav
            layout
            initial={{ width: "100%", borderRadius: 0, top: 0, border: "0px solid transparent" }}
            animate={
                scrolled
                    ? {
                        width: "fit-content",
                        minWidth: "600px",
                        borderRadius: "9999px",
                        y: 20,
                        backgroundColor: "rgba(22, 22, 24, 0.8)",
                        backdropFilter: "blur(12px)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                    }
                    : {
                        width: "100%",
                        borderRadius: 0,
                        y: 0,
                        backgroundColor: "rgba(0,0,0,0)",
                        backdropFilter: "blur(0px)",
                        border: "0px solid transparent",
                    }
            }
            transition={{
                type: "spring",
                stiffness: 80,
                damping: 20,
            }}
            className={clsx(
                "fixed left-0 right-0 mx-auto z-50 flex items-center justify-between px-6 h-16 transition-colors"
                // Original classes removed as motion handles layout styles
            )}
        >
            {/* Inner Container to handle width constraints in full-width mode */}
            <div className={clsx("w-full flex items-center justify-between gap-4 pl-2 pr-2", !scrolled && "max-w-7xl mx-auto")}>
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-accent-primary text-white p-1.5 rounded-lg group-hover:scale-105 transition-transform duration-200">
                        <Command size={20} strokeWidth={2.5} />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-text-primary">Pix</span>
                </Link>

                {/* Desktop Links - Animate Presence for smooth switching if needed, or simple opacity */}
                <motion.div
                    layout="position"
                    className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary"
                >
                    <Link href="#features" className="hover:text-accent-primary transition-colors">
                        Features
                    </Link>
                    <Link href="#templates" className="hover:text-accent-primary transition-colors">
                        Templates
                    </Link>
                    <Link href="#developers" className="hover:text-accent-primary transition-colors">
                        Developers
                    </Link>
                    <Link href="#pricing" className="hover:text-accent-primary transition-colors">
                        Pricing
                    </Link>
                </motion.div>

                {/* CTA */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/api/auth/signin"
                        className="hidden md:block text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
                    >
                        Log in
                    </Link>
                    <Link
                        href="/pricing"
                        className="bg-accent-primary hover:bg-accent-secondary text-white text-sm font-medium px-4 py-2 rounded-full transition-all shadow-lg shadow-accent-primary/20 hover:shadow-accent-secondary/30"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
}
