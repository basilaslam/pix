import { Mail } from "lucide-react";
import Link from "next/link";

export default function VerifyRequestPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-6">
            <div className="w-full max-w-md text-center space-y-8 p-8 rounded-2xl border border-gray-800 bg-gray-900/50 backdrop-blur-xl">
                <div className="flex justify-center mb-6">
                    <div className="bg-indigo-600/10 p-4 rounded-full text-indigo-500">
                        <Mail size={48} />
                    </div>
                </div>

                <h1 className="text-3xl font-bold tracking-tight">Check your email</h1>

                <p className="text-gray-400 text-lg">
                    A sign in link has been sent to your email address.
                </p>

                <div className="pt-4">
                    <Link
                        href="/auth/signin"
                        className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center justify-center gap-2"
                    >
                        ← Back to sign in
                    </Link>
                </div>
            </div>
        </div>
    );
}
