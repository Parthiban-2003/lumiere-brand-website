import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { quizQuestions, getRecommendation } from './quizData';

export default function FrameQuiz({ isOpen, onClose }) {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [recommendation, setRecommendation] = useState(null);

    const handleSelect = (option) => {
        const newAnswers = [...answers, option];
        setAnswers(newAnswers);

        if (step < quizQuestions.length - 1) {
            setStep(step + 1);
        } else {
            setRecommendation(getRecommendation(newAnswers));
        }
    };

    const resetQuiz = () => {
        setStep(0);
        setAnswers([]);
        setRecommendation(null);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] bg-ink/95 backdrop-blur-xl flex items-center justify-center p-6"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                    className="relative glass-strong rounded-sm p-8 lg:p-12 max-w-2xl w-full border border-gold/20"
                    onClick={e => e.stopPropagation()}
                >
                    <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-gold transition-colors">
                        <X size={24} />
                    </button>

                    <AnimatePresence mode="wait">
                        {!recommendation ? (
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="flex items-center gap-3 mb-8">
                                    <Sparkles size={16} className="text-gold" />
                                    <span className="text-[11px] tracking-[0.4em] text-gold uppercase">Step {step + 1} of {quizQuestions.length}</span>
                                </div>

                                <h2 className="font-display text-3xl lg:text-4xl text-white mb-10 leading-tight">
                                    {quizQuestions[step].question}
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {quizQuestions[step].options.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => handleSelect(option)}
                                            className="p-5 rounded-sm border border-white/10 text-left text-white/80 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 text-sm tracking-wide"
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                className="text-center"
                            >
                                <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-6">
                                    <Sparkles size={32} className="text-gold" />
                                </div>
                                <h2 className="font-display text-3xl lg:text-4xl text-white mb-4">Your Perfect Match</h2>
                                <p className="text-white/60 mb-8">Based on your elegant taste, we recommend:</p>

                                <div className="glass p-8 rounded-sm border border-gold/30 mb-8">
                                    <h3 className="font-display text-2xl text-gold mb-2">{recommendation.name}</h3>
                                    <p className="text-white/80 text-sm tracking-wider">
                                        Finish: <span className="text-white font-semibold">{recommendation.finish}</span> •
                                        Mat: <span className="text-white font-semibold">{recommendation.mat}</span>
                                    </p>
                                </div>

                                <button
                                    onClick={onClose}
                                    className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gold text-ink text-[12px] font-semibold tracking-[0.2em] hover:bg-gold/90 transition-colors"
                                >
                                    VIEW THIS FRAME <ArrowRight size={14} />
                                </button>
                                <button onClick={resetQuiz} className="block mx-auto mt-4 text-xs text-white/40 hover:text-white transition-colors tracking-wider">
                                    RETAKE QUIZ
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}