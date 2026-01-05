"use client";

import Link from "next/link";
import { Command } from "lucide-react";
import { useState, useEffect } from "react";
import clsx from "clsx";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed w-full z-50 top-0 border-b transition-all duration-300",
                scrolled
                    ? "border-slate-200 bg-white/70 backdrop-blur-md shadow-sm"
                    : "border-transparent bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
                            <Command size={20} strokeWidth={2.5} />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900">Pix</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <Link href="#features" className="hover:text-indigo-600 transition">
                            Features
                        </Link>
                        <Link href="#templates" className="hover:text-indigo-600 transition">
                            Templates
                        </Link>
                        <Link href="#developers" className="hover:text-indigo-600 transition">
                            Developers
                        </Link>
                        <Link href="#pricing" className="hover:text-indigo-600 transition">
                            Pricing
                        </Link>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/editor"
                            className="hidden md:block text-sm font-medium text-slate-600 hover:text-indigo-600"
                        >
                            Log in
                        </Link>
                        <Link
                            href="/editor"
                            className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2 rounded-full transition shadow-lg shadow-indigo-500/20"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
