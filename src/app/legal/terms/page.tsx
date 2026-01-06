export default function TermsPage() {
    return (
        <div className="min-h-screen bg-black py-24 px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-gray-300">
                <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
                <div className="space-y-6">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Terms</h2>
                    <p>
                        By accessing our website, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
                    </p>
                    <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials (information or software) on our website for personal, non-commercial transitory viewing only.
                    </p>
                    <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. Disclaimer</h2>
                    <p>
                        The materials on our website are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>
                </div>
            </div>
        </div>
    );
}
