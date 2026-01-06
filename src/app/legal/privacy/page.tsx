export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-black py-24 px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-gray-300">
                <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
                <div className="space-y-6">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        Your privacy is important to us. It is our policy to respect your privacy regarding any information we may collect from you across our website.
                    </p>
                    <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Information We Collect</h2>
                    <p>
                        We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.
                    </p>
                    <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Usage of Information</h2>
                    <p>
                        We use the data we collect to operate and maintain our services, improve user experience, and send you important updates.
                    </p>
                    <h2 className="text-2xl font-semibold text-white mt-8 mb-4">3. Data Retention</h2>
                    <p>
                        We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we’ll protect within commercially acceptable means to prevent loss and theft.
                    </p>
                </div>
            </div>
        </div>
    );
}
