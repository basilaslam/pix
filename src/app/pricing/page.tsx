"use client";

import { PricingCard } from "@/components/landing/PricingCard";

export default function PricingPage() {
    const handleSubscribe = (plan: string) => {
        // TODO: Initiate Payment Flow
        console.log(`Subscribing to ${plan}`);
        alert(`Subscribing to ${plan} (Coming Soon: Razorpay/Stripe Flow)`);
    };

    return (
        <div className="min-h-screen bg-black py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-400">Pricing</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Choose the right plan for you
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-300">
                        Simple, transparent pricing. No hidden fees. Cancel anytime.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 text-center sm:mt-20 lg:max-w-none lg:grid-cols-3">
                    <PricingCard
                        title="Hobby"
                        price="Free"
                        description="Perfect for side projects and learning."
                        features={[
                            "Up to 3 Projects",
                            "Basic Analytics",
                            "Community Support",
                            "1GB Storage"
                        ]}
                        ctaText="Get Started"
                        onCtaClick={() => handleSubscribe("free")}
                    />
                    <PricingCard
                        title="Pro"
                        price="$15"
                        description="For professional developers and creators."
                        popular={true}
                        features={[
                            "Unlimited Projects",
                            "Advanced Analytics",
                            "Priority Email Support",
                            "10GB Storage",
                            "Custom Domains",
                            "Team Collaboration"
                        ]}
                        ctaText="Subscribe"
                        onCtaClick={() => handleSubscribe("pro")}
                    />
                    <PricingCard
                        title="Enterprise"
                        price="$99"
                        description="For large teams and organizations."
                        features={[
                            "Unlimited Everything",
                            "24/7 Dedicated Support",
                            "SLA",
                            "SSO Integration",
                            "Audit Logs",
                            "On-premise Deployment options"
                        ]}
                        ctaText="Contact Sales"
                        onCtaClick={() => handleSubscribe("enterprise")}
                    />
                </div>
            </div>
        </div>
    );
}
