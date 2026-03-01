"use client";

import { signIn } from "next-auth/react";
import { useState, Suspense, useEffect } from "react";
import { Command, Mail, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

function SignInContent() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const searchParams = useSearchParams();

    useEffect(() => {
        const error = searchParams.get("error");
        if (error === "OAuthAccountNotLinked") {
            toast.error("Account already exists with a different provider. Please sign in with the original provider.");
        } else if (error) {
            toast.error("An error occurred during sign in. Please try again.");
        }
    }, [searchParams]);

    const handleEmailSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        try {
            await signIn("nodemailer", { email, callbackUrl: "/dashboard" });
            toast.success("Check your email for the magic link!");
        } catch (error) {
            toast.error("Failed to send magic link. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true);
        try {
            await signIn("google", { callbackUrl: "/dashboard" });
        } catch (error) {
            toast.error("Failed to initiate Google sign in");
            setIsGoogleLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-black text-white">
            {/* Left: Branding & Visuals */}
            <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-900/40 via-black to-black border-r border-gray-900">
                <div className="absolute top-0 right-0 p-12 opacity-20">
                    <svg width="400" height="400" viewBox="0 0 100 100" className="text-indigo-500 fill-current">
                        <circle cx="50" cy="50" r="40" />
                    </svg>
                </div>

                <div className="z-10">
                    <Link href="/" className="flex items-center gap-3 w-fit">
                        <div className="bg-indigo-600 text-white p-2 rounded-xl text-xl">
                            <Command size={24} strokeWidth={2.5} />
                        </div>
                        <span className="font-bold text-2xl tracking-tight">Pix</span>
                    </Link>
                </div>

                <div className="z-10 max-w-lg">
                    <h2 className="text-4xl font-bold mb-6 leading-tight">
                        Design beautiful <br />
                        <span className="text-indigo-400">PDFs visually.</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        Join thousands of developers building invoices, reports, and contracts without writing PDF generation code.
                    </p>
                </div>

                <div className="z-10 text-sm text-gray-500">
                    © {new Date().getFullYear()} Pix Inc.
                </div>
            </div>

            {/* Right: Auth Form */}
            <div className="flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 bg-black">
                <div className="w-full max-w-sm space-y-8">
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
                        <p className="mt-2 text-gray-400">Sign in to your account to continue</p>
                    </div>

                    <div className="space-y-4">
                        {/* Google Sign In */}
                        <button
                            onClick={handleGoogleSignIn}
                            disabled={isGoogleLoading || isLoading}
                            className="w-full flex items-center justify-center gap-3 bg-white text-black hover:bg-gray-200 font-semibold py-3 px-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {isGoogleLoading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        fill="#4285F4"
                                    />
                                    <path
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        fill="#34A853"
                                    />
                                    <path
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                        fill="#FBBC05"
                                    />
                                    <path
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                        fill="#EA4335"
                                    />
                                </svg>
                            )}
                            Sign in with Google
                        </button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-gray-800" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-black px-2 text-gray-500">Or continue with email</span>
                            </div>
                        </div>

                        {/* Email Sign In */}
                        <form onSubmit={handleEmailSignIn} className="space-y-4">
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-300">
                                    Email address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 text-gray-500" size={18} />
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-gray-900 border border-gray-800 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 block pl-10 p-3 rounded-xl placeholder-gray-500 transition-colors"
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading || isGoogleLoading}
                                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                            >
                                {isLoading ? <Loader2 className="animate-spin" size={20} /> : "Sign in with Email"}
                                {!isLoading && <ArrowRight size={18} />}
                            </button>
                        </form>
                    </div>

                    <p className="text-center text-sm text-gray-500">
                        By clicking continue, you agree to our{" "}
                        <Link href="/legal/terms" className="underline hover:text-white">
                            Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/legal/privacy" className="underline hover:text-white">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function SignInPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>}>
            <SignInContent />
        </Suspense>
    );
}
