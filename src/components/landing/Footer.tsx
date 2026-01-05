import Link from "next/link";
import { Command, Github, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-indigo-600 text-white p-1 rounded-md">
                                <Command size={16} strokeWidth={2.5} />
                            </div>
                            <span className="font-bold text-lg text-slate-900">Pix</span>
                        </div>
                        <p className="text-sm text-slate-500">The standard for visual PDF generation.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li><Link href="#" className="hover:text-indigo-600">Editor</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">Templates</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">API</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">Pricing</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-900 mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li><Link href="#" className="hover:text-indigo-600">Documentation</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">Blog</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">Community</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-slate-600">
                            <li><Link href="#" className="hover:text-indigo-600">About</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">Legal</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600">Privacy</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-400">© 2024 Pix Inc. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="#" className="text-slate-400 hover:text-slate-600">
                            <Twitter size={20} />
                        </Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-600">
                            <Github size={20} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
