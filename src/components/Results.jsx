import React from 'react';

export default function Results({ recommendations, onRestart }) {
    if (!recommendations) return null;

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-in-up">
                <div className="inline-block p-2 px-4 rounded-full bg-green-100 text-green-700 font-bold text-xs0 mb-4 tracking-wider uppercase">
                    Recommendation Ready
                </div>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                    Your Optimized <span className="text-[#4285F4]">GCP Architecture</span>
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Based on your requirements, we've selected the optimal services for performance, scale, and budget.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {/* Compute */}
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xl shadow-blue-900/5 hover:shadow-blue-900/10 transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-2 h-full bg-[#4285F4]"></div>
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">Compute</span>
                        <span className="text-3xl">🖥️</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#4285F4] transition-colors">
                        {recommendations.compute.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-6 min-h-[40px]">
                        {recommendations.compute.desc}
                    </p>
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                        <p className="text-sm text-blue-800 font-medium leading-relaxed">
                            <span className="block text-xs uppercase text-blue-400 mb-1 font-bold">Why this fits:</span>
                            {recommendations.compute.reason}
                        </p>
                    </div>
                </div>

                {/* Database */}
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xl shadow-blue-900/5 hover:shadow-blue-900/10 transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-2 h-full bg-[#34A853]"></div>
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">Database</span>
                        <span className="text-3xl">🗄️</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#34A853] transition-colors">
                        {recommendations.database.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-6 min-h-[40px]">
                        {recommendations.database.desc}
                    </p>
                    <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                        <p className="text-sm text-green-800 font-medium leading-relaxed">
                            <span className="block text-xs uppercase text-green-600/50 mb-1 font-bold">Why this fits:</span>
                            {recommendations.database.reason}
                        </p>
                    </div>
                </div>

                {/* Storage */}
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xl shadow-blue-900/5 hover:shadow-blue-900/10 transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-2 h-full bg-[#FBBC05]"></div>
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">Storage</span>
                        <span className="text-3xl">📦</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#FBBC05] transition-colors">
                        {recommendations.storage.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-6 min-h-[40px]">
                        {recommendations.storage.desc}
                    </p>
                    <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
                        <p className="text-sm text-yellow-800 font-medium leading-relaxed">
                            <span className="block text-xs uppercase text-yellow-600/50 mb-1 font-bold">Why this fits:</span>
                            {recommendations.storage.reason}
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex justify-center pb-20">
                <button
                    onClick={onRestart}
                    className="flex items-center gap-2 px-8 py-3 bg-white border border-gray-200 text-gray-600 font-semibold rounded-lg hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 transition-all"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Start New Analysis
                </button>
            </div>
        </div>
    );
}
