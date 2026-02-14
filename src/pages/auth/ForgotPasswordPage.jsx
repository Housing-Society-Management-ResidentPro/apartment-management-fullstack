import React, { useState } from 'react';
import { Shield, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock password reset request
        setSubmitted(true);
    };

    return (
        <div className="flex min-h-screen bg-[#faf5ff] font-sans overflow-hidden">
            {/* Left Column: Image with Overlay */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-purple-900 border-r border-purple-100/10">
                <img
                    src="/assets/login-bg.png"
                    alt="Reset Password"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-violet-900/60 to-purple-800/40 transition duration-700"></div>

                <div className="relative z-10 flex flex-col items-center justify-center w-full p-20 text-white text-center">
                    <h1 className="text-4xl font-black mb-4 animate-in fade-in slide-in-from-bottom-5 duration-700 tracking-tight">
                        Account Recovery
                    </h1>
                    <p className="text-lg font-medium opacity-90 max-w-sm animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-200 uppercase tracking-widest text-purple-100">
                        CommunityHub <span className="text-white">Pro</span>
                    </p>
                </div>
            </div>

            {/* Right Column: Forgot Password Form */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 bg-[#faf5ff]">
                <div className="w-full max-w-md animate-in fade-in slide-in-from-right-8 duration-700">
                    <div className="text-center mb-10 flex flex-col items-center">
                        <div className="inline-flex items-center justify-center p-3.5 bg-purple-50 rounded-2xl mb-6 shadow-xl shadow-purple-100/20">
                            <Shield className="h-8 w-8 text-purple-600" />
                        </div>
                        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">CommunityHub Pro Prestige</h2>
                        <h1 className="text-xl font-black text-gray-800 tracking-tight">Recover your secure access</h1>
                    </div>

                    <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-purple-100/30 border border-purple-50 relative">
                        <Link to="/login" className="inline-flex items-center gap-2 text-[10px] font-black text-purple-600 uppercase tracking-widest mb-10 hover:translate-x-[-4px] transition">
                            <ArrowRight className="h-4 w-4 rotate-180" /> Back to Login
                        </Link>

                        {!submitted ? (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-300 group-focus-within:text-purple-600 transition-colors" />
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="your@email.com"
                                            className="w-full pl-13 pr-6 py-4 bg-[#faf5ff] border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-purple-200 transition outline-none"
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="w-full py-5 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-purple-100 pro-button flex items-center justify-center gap-3">
                                    Send Reset Link <ArrowRight className="h-4 w-4" />
                                </button>

                                <p className="text-[11px] text-gray-400 text-center font-medium leading-relaxed">
                                    We'll send a recovery link to your registered email address.
                                </p>
                            </form>
                        ) : (
                            <div className="text-center py-8 animate-in zoom-in duration-500">
                                <div className="inline-flex items-center justify-center p-4 bg-purple-50 rounded-full mb-6">
                                    <CheckCircle2 className="h-12 w-12 text-purple-600" />
                                </div>
                                <h3 className="text-xl font-black text-gray-800 mb-4">Request Sent!</h3>
                                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed mb-8">
                                    Check your inbox for instructions to reset your password.
                                </p>
                                <Link to="/login" className="inline-flex items-center justify-center w-full py-5 bg-purple-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-purple-100 pro-button">
                                    Return to Login
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
