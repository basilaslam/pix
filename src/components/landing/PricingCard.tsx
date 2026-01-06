import { Check } from "lucide-react";
// If cn doesn't exist, I'll fallback to simple template literals or create it.
// Checking dependenceis: clsx and tailwind-merge are installed.

interface PricingCardProps {
    title: string;
    price: string;
    description: string;
    features: string[];
    ctaText: string;
    popular?: boolean;
    onCtaClick?: () => void;
    className?: string;
}

// Minimal utility if not imported
function classNames(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(' ');
}

export function PricingCard({
    title,
    price,
    description,
    features,
    ctaText,
    popular,
    onCtaClick,
    className,
}: PricingCardProps) {
    return (
        <div
            className={classNames(
                "relative rounded-2xl p-8 shadow-xl transition-all hover:scale-105 duration-300 border",
                popular ? "border-indigo-500 bg-gray-900/50 scale-105 ring-2 ring-indigo-500/50" : "border-gray-800 bg-gray-950",
                className
            )}
        >
            {popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    Most Popular
                </div>
            )}

            <div className="mb-6">
                <h3 className="text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-gray-400">{description}</p>
            </div>

            <div className="mb-6 flex items-baseline">
                <span className="text-4xl font-extrabold text-white">{price}</span>
                {price !== "Free" && <span className="ml-1 text-gray-400">/month</span>}
            </div>

            <ul className="mb-8 space-y-4">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                        <Check className="mr-3 h-5 w-5 text-indigo-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            <button
                onClick={onCtaClick}
                className={classNames(
                    "w-full rounded-lg px-4 py-3 text-sm font-bold transition-colors",
                    popular
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30"
                        : "bg-gray-800 text-white hover:bg-gray-700"
                )}
            >
                {ctaText}
            </button>
        </div>
    );
}
