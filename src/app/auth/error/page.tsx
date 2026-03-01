"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Suspense } from "react";

function AuthErrorContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error");

    let errorMessage = "An unknown error occurred.";
    if (error === "Configuration") {
        errorMessage = "There is a problem with the server configuration.";
    } else if (error === "AccessDenied") {
        errorMessage = "You do not have permission to sign in.";
    } else if (error === "Verification") {
        errorMessage = "The sign in link is no longer valid or has expired.";
    } else {
        errorMessage = "An error occurred during authentication. Please try again.";
    }

    return (
        <div className="flex flex-col items-center text-center space-y-6">
            <div className="bg-red-500/10 p-4 rounded-full text-red-500">
                <AlertCircle size={48} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Authentication Error</h1>
            <p className="text-gray-400 text-lg max-w-md">
                {errorMessage}
            </p>
            <div className="pt-4">
                <Link
                    href="/auth/signin"
                    className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors"
                >
                    <ArrowLeft size={18} /> Back to Sign In
                </Link>
            </div>
        </div>
    );
}

export default function AuthErrorPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-black text-white p-6">
            <Suspense fallback={<div>Loading...</div>}>
                <AuthErrorContent />
            </Suspense>
        </div>
    );
}
