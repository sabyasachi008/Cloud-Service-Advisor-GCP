import React, { useState } from 'react';
import { questions } from '../utils/recommendationEngine';

export default function Questionnaire({ onComplete, onBack }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [direction, setDirection] = useState('forward');

    const currentQuestion = questions[currentStep];
    const isLastStep = currentStep === questions.length - 1;

    const handleOptionSelect = (value) => {
        const newAnswers = { ...answers, [currentQuestion.id]: value };
        setAnswers(newAnswers);

        // Auto advance for smoother UX after brief delay
        setTimeout(() => {
            if (isLastStep) {
                onComplete(newAnswers);
            } else {
                setDirection('forward');
                setCurrentStep(prev => prev + 1);
            }
        }, 200);
    };

    const handleBack = () => {
        if (currentStep === 0) {
            onBack();
        } else {
            setDirection('backward');
            setCurrentStep(prev => prev - 1);
        }
    };

    return (
        <div className="min-h-screen pt-20 pb-12 px-4 flex flex-col items-center justify-center max-w-4xl mx-auto">

            {/* Progress Bar */}
            <div className="w-full max-w-md mb-12">
                <div className="flex justify-between text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                    <span>Step {currentStep + 1} of {questions.length}</span>
                    <span>{Math.round(((currentStep) / questions.length) * 100)}% Complete</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#4285F4] transition-all duration-500 ease-out rounded-full"
                        style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <div className="w-full max-w-2xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center animate-fade-in">
                    {currentQuestion.text}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => handleOptionSelect(option.value)}
                            className={`
                        group flex flex-col items-center p-6 bg-white border-2 rounded-xl transition-all duration-200
                        ${answers[currentQuestion.id] === option.value
                                    ? 'border-[#4285F4] bg-blue-50 shadow-md ring-2 ring-blue-200'
                                    : 'border-gray-100 hover:border-[#4285F4] hover:shadow-lg hover:-translate-y-1'
                                }
                    `}
                        >
                            <span className="text-4xl mb-3 grayscale group-hover:grayscale-0 transition-all duration-300">
                                {option.icon}
                            </span>
                            <span className="font-semibold text-gray-900 group-hover:text-[#4285F4] transition-colors">
                                {option.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 flex justify-start w-full max-w-2xl">
                <button
                    onClick={handleBack}
                    className="flex items-center text-gray-400 hover:text-gray-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    ← Back
                </button>
            </div>
        </div>
    );
}
