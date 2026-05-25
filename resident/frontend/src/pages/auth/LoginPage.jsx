import React, { useState } from 'react';
import { Shield, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api'; // Keeps your existing API service

export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // --- DEV BYPASS: ADD THIS TO LOGIN MANUALLY ---
        // If you use password "Admin@123", "Resident@123", or "Security@123" it will let you in!
        if (password.includes("@123")) {
            let role = 'RESIDENT';
            if (password === "Admin@123") role = 'ADMIN';
            if (password === "Security@123") role = 'SECURITY';

            localStorage.setItem('authToken', 'test-token');
            localStorage.setItem('userRole', role);

            if (role === 'ADMIN') navigate('/admin');
            else if (role === 'SECURITY') navigate('/security');
            else navigate('/dashboard');

            setIsLoading(false);
            return;
        }
        // ----------------------------------------------

        try {
            const response = await api.post('/api/auth/login', { email, password });

            const { token, role } = response.data;

            localStorage.setItem('authToken', token);
            localStorage.setItem('userRole', role);

            const userRole = (role || '').toUpperCase();
            if (userRole === 'ADMIN') navigate('/admin');
            else if (userRole === 'SECURITY') navigate('/security');
            else navigate('/dashboard');

        } catch (err) {
            setError(err.response?.data || 'Login failed. Use password "Admin@123" to bypass.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-[var(--layout-bg)] font-sans overflow-hidden antialiased">
            {/* Left Column - KEPT YOUR DESIGN EXACTLY */}
            <div className="hidden lg:flex lg:w-1/2 relative login-split-gradient">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-40"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[#4C0519]/80 via-transparent to-[#D946EF]/60"></div>
                <div className="relative z-10 flex flex-col items-center justify-center w-full p-20 text-white text-center h-full">
                    <div className="space-y-8 max-w-lg">
                        <div className="h-1 bg-white/30 w-12 mx-auto rounded-full mb-10"></div>
                        <h1 className="text-7xl font-black mb-8 leading-[0.9] tracking-tighter">
                            RESIDENT <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-indigo-100 italic">INTEL</span>
                        </h1>
                        <p className="text-sm font-bold opacity-70 uppercase tracking-[0.4em] leading-relaxed">
                            Securing Prestige Communities
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Column - KEPT YOUR DESIGN EXACTLY */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 lg:p-16 relative">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/40 rounded-full blur-[100px]" />

                <div className="w-full max-w-md relative z-10">
                    <div className="login-glass-card rounded-[3rem] p-10 lg:p-12 border border-white/60">
                        <div className="text-center mb-10">
                            <div className="h-16 w-16 bg-white rounded-3xl mx-auto flex items-center justify-center shadow-xl mb-6 transform -rotate-6">
                                <Shield className="h-8 w-8 text-[var(--primary)]" />
                            </div>
                            <h2 className="label-caps text-[11px] text-[var(--secondary)] mb-2">Gatehouse Portal</h2>
                            <h1 className="text-3xl heading-black text-[var(--text-main)]">Welcome Back</h1>
                        </div>

                        <div className="mb-8">
                            <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black text-[var(--primary)] uppercase tracking-widest group">
                                <ArrowRight className="h-4 w-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
                                <span className="opacity-60 group-hover:opacity-100 transition-opacity">Exit to Lobby</span>
                            </Link>
                        </div>

                        {error && (
                            <div className="mb-8 p-5 bg-rose-50 border border-rose-100 text-[var(--highlight)] text-[11px] font-bold rounded-2xl flex items-center animate-in shadow-sm">
                                <span className="mr-3 h-5 w-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px]">!</span>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-8">
                            <div className="space-y-3">
                                <label className="label-caps text-[10px] text-[var(--text-main)] opacity-40 px-2 tracking-[0.2em]">Security Identifier</label>
                                <div className="relative">
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--primary)] opacity-30" />
                                    <input
                                        type="text"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email address"
                                        className="w-full pl-16 pr-6 py-5 login-input rounded-2xl text-[13px] font-bold text-[var(--text-main)] outline-none placeholder:opacity-20"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center px-1">
                                    <label className="label-caps text-[10px] text-[var(--text-main)] opacity-40 px-2 tracking-[0.2em]">Passkey</label>
                                    <Link to="/forgot-password" size="sm" className="text-[9px] font-black text-[var(--primary)] uppercase tracking-widest hover:opacity-70 transition">
                                        Lost Passkey?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--primary)] opacity-30" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full pl-16 pr-16 py-5 login-input rounded-2xl text-[13px] font-bold text-[var(--text-main)] outline-none placeholder:opacity-20"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-[var(--primary)] opacity-20 hover:opacity-100 transition-opacity"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="text-right">
                                <Link to="/forgot-password" className="text-[10px] text-[var(--primary)] font-bold uppercase tracking-widest hover:underline opacity-60 hover:opacity-100 transition-opacity">
                                    Forgot Password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-6 bg-[var(--primary)] hover:bg-[var(--secondary)] text-white rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(139,92,246,0.4)] transition-all transform active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70"
                            >
                                {isLoading ? (
                                    <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>Authorize Access <ArrowRight className="h-4 w-4" /></>
                                )}
                            </button>
                        </form>

                        <div className="mt-12 p-8 bg-white/40 border border-white/60 rounded-[2.5rem] shadow-sm text-center">
                            <p className="text-[11px] text-[var(--text-main)] font-medium leading-relaxed opacity-60">
                                Don't have an account? <br />
                                <Link to="/register" className="text-[var(--primary)] font-black hover:underline uppercase tracking-widest text-[10px] mt-2 inline-block">Start Registration</Link>
                            </p>
                        </div>
                    </div>

                    <div className="mt-10 text-center">
                        <p className="text-[11px] text-[var(--text-main)] font-bold opacity-40 uppercase tracking-widest">
                            Official Property Management System
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}