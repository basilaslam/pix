"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4 text-slate-900">Pricing that scales with you</h2>
                    <p className="text-lg text-slate-500">Start for free, upgrade when you need the API.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Free */}
                    <PricingCard
                        title="Starter"
                        price="$0"
                        description="Perfect for hobbyists trying out the editor."
                        features={[
                            "Unlimited Projects (Local)",
                            "Standard PDF Export",
                            "5 Templates",
                        ]}
                        cta="Start Free"
                        href="/editor"
                    />

                    {/* Pro (Highlighted) */}
                    <PricingCard
                        title="Pro"
                        price="$19"
                        description="For freelancers and power users."
                        features={[
                            "Cloud Save (Unlimited)",
                            <b>React Code Export</b>,
                            "All Premium Templates",
                        ]}
                        cta="Get Pro"
                        href="#"
                        highlighted
                    />

                    {/* API */}
                    <PricingCard
                        title="API"
                        price="$49"
                        description="Automate generation for your app."
                        features={[
                            "Everything in Pro",
                            "5,000 PDF Generations",
                            "Priority Support",
                        ]}
                        cta="Contact Sales"
                        href="#"
                    />
                </div>
            </div>
        </section>
    );
}

function PricingCard({
    title,
    price,
    description,
    features,
    cta,
    href,
    highlighted = false,
}: {
    title: string;
    price: string;
    description: string;
    features: (string | React.ReactNode)[];
    cta: string;
    href: string;
    highlighted?: boolean;
}) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className={clsx(
                "bg-white p-8 rounded-2xl flex flex-col relative",
                highlighted
                    ? "border-2 border-indigo-600 shadow-xl scale-105 z-10"
                    : "border border-slate-200 shadow-sm"
            )}
        >
            {highlighted && (
                <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                    POPULAR
                </div>
            )}
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-slate-900">{price}</span>
                <span className="text-slate-500">/mo</span>
            </div>
            <p className="text-sm text-slate-500 mb-8">{description}</p>
            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                        <Check className="w-5 h-5 text-indigo-600 shrink-0" />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
            <Link
                href={href}
                className={clsx(
                    "block w-full py-2.5 text-center text-sm font-semibold rounded-lg transition",
                    highlighted
                        ? "text-white bg-indigo-600 hover:bg-indigo-700"
                        : "text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
                )}
            >
                {cta}
            </Link>
        </motion.div>
    );
}
