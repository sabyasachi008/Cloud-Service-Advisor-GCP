import React from 'react';

export default function Landing({ onStart }) {
    return (
        <div className="min-h-screen pt-16 flex flex-col justify-center items-center text-center px-4 bg-gradient-to-br from-blue-50 to-white">
            <div className="max-w-3xl space-y-8 animate-fade-in-up">
                <div className="inline-block p-2 px-4 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4">
                    ✨ Architect Your Cloud Solution in Seconds
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
                    Find the perfect <span className="text-[#4285F4]">GCP Services</span> <br /> for your next project settings.
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    Stop guessing. Answer 4 simple questions and get a production-ready architectural recommendation tailored to your needs.
                </p>

                <div className="pt-8 w-full flex justify-center">
                    <button
                        onClick={onStart}
                        className="group relative px-8 py-4 bg-[#4285F4] hover:bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Start Advisor
                        <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                    </button>
                </div>

                <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-400 text-sm font-medium">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">⚡</span>
                        <span>Fast</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">🎯</span>
                        <span>Accurate</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">🔒</span>
                        <span>Secure</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">💡</span>
                        <span>Smart</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
