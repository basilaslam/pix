export default function SocialProof() {
    return (
        <section className="py-10 border-y border-slate-100 bg-white">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">
                    Generating 10,000+ PDFs daily for teams like
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Fake Logos for Demo */}
                    <div className="font-bold text-xl flex items-center gap-1 text-slate-900">
                        <div className="w-5 h-5 bg-slate-800 rounded-full"></div> Acme Corp
                    </div>
                    <div className="font-bold text-xl flex items-center gap-1 text-slate-900">
                        <div className="w-5 h-5 bg-slate-800 transform rotate-45"></div> Vertex
                    </div>
                    <div className="font-bold text-xl flex items-center gap-1 text-slate-900">
                        <div className="w-5 h-5 border-2 border-slate-800 rounded-sm"></div> Layers
                    </div>
                    <div className="font-bold text-xl flex items-center gap-1 text-slate-900">
                        <div className="w-5 h-5 bg-slate-800 rounded-tr-lg"></div> Sisyphus
                    </div>
                </div>
            </div>
        </section>
    );
}
