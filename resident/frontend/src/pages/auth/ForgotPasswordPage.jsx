import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Building2, ArrowLeft, Mail, Lock, KeyRound, CheckCircle2, AlertCircle, Shield, ArrowRight } from 'lucide-react';
import api from '../../services/api';

export default function ForgotPasswordPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const [step, setStep] = useState(1); // 1=email, 2=code, 3=new password
    const [email, setEmail] = useState('');
    const [otpCode, setOtpCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const emailFromUrl = params.get('email');
        if (emailFromUrl) {
            setEmail(emailFromUrl);
        }
    }, [location]);

    // Step 1: Send email for password reset verification code
    const handleSendEmail = async () => {
        setError('');
        setSuccess('');

        if (!email) {
            setError('Please enter your registered email address.');
            return;
        }

        setIsSubmitting(true);
        try {
            await api.post('/api/auth/forgot-password', { email });
            setSuccess('Reset code sent! Please check your email inbox.');
            setStep(2);
        } catch (err) {
            const errMsg = err.response?.data;
            if (err.response?.status === 404) {
                setError('No account found with this email address.');
            } else if (typeof errMsg === 'string') {
                setError(errMsg);
            } else {
                setError('Failed to send reset code. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    // Step 2: Verify the OTP code
    const handleVerifyCode = async () => {
        setError('');
        setSuccess('');

        if (!otpCode || otpCode.length !== 6) {
            setError('Please enter the 6-digit code sent to your email.');
            return;
        }

        setIsSubmitting(true);
        try {
            await api.post('/api/auth/verify-code', { email, code: otpCode });
            setSuccess('Code verified! Please set your new password.');
            setStep(3);
        } catch (err) {
            const errMsg = err.response?.data;
            setError(typeof errMsg === 'string' ? errMsg : 'Invalid code. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Step 3: Submit new password
    const handleResetPassword = async () => {
        setError('');
        setSuccess('');

        if (!newPassword || !confirmPassword) {
            setError('Please fill in both password fields.');
            return;
        }
        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match. Please re-enter.');
            return;
        }

        setIsSubmitting(true);
        try {
            await api.post('/api/auth/reset-password', {
                email,
                newPassword,
                code: otpCode
            });
            setSuccess('Password reset successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2500);
        } catch (err) {
            const errMsg = err.response?.data;
            setError(typeof errMsg === 'string' ? errMsg : 'Failed to reset password. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-white font-sans text-gray-800">
            {/* Top Navbar */}
            <nav className="w-full h-16 px-8 flex items-center justify-between border-b border-gray-100 mb-10">
                <div className="flex items-center gap-2">
                    <div className="text-purple-600">
                        <Building2 className="h-6 w-6" />
                    </div>
                    <span className="text-lg font-bold text-gray-800">Harmony Heights</span>
                </div>
                <Link to="/login" className="inline-flex items-center gap-2 px-4 py-2 border border-purple-400 text-purple-600 rounded-lg text-xs font-bold hover:bg-purple-50 transition">
                    <ArrowLeft className="h-4 w-4" /> Back to Login
                </Link>
            </nav>

            <div className="flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-[500px] bg-white rounded-3xl shadow-[0_0_50px_rgba(147,51,234,0.1)] overflow-hidden border border-purple-50">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#9333ea] via-[#c026d3] to-[#ef4444] p-10 text-center text-white relative">
                        <div className="h-16 w-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <KeyRound className="h-8 w-8 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold mb-2">Reset Password</h1>
                        <p className="text-[10px] uppercase font-bold tracking-widest opacity-90">
                            Step {step} of 3 • Secure Recovery
                        </p>
                    </div>

                    <div className="p-8 lg:p-12">
                        {/* Step Indicator */}
                        <div className="flex justify-center items-center mb-10">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? (step > 1 ? 'bg-emerald-500 text-white' : 'bg-purple-600 text-white shadow-xl shadow-purple-200') : 'bg-gray-100 text-gray-400'}`}>
                                {step > 1 ? <CheckCircle2 className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                            </div>
                            <div className={`h-[2px] w-12 mx-2 ${step >= 2 ? 'bg-emerald-500' : 'bg-gray-100'}`}></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? (step > 2 ? 'bg-emerald-500 text-white' : 'bg-purple-600 text-white shadow-xl shadow-purple-200') : 'bg-gray-100 text-gray-400'}`}>
                                {step > 2 ? <CheckCircle2 className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                            </div>
                            <div className={`h-[2px] w-12 mx-2 ${step >= 3 ? 'bg-emerald-500' : 'bg-gray-100'}`}></div>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-purple-600 text-white shadow-xl shadow-purple-200' : 'bg-gray-100 text-gray-400'}`}>
                                <Lock className="h-4 w-4" />
                            </div>
                        </div>

                        {/* Error / Success Messages */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-red-100 flex items-center gap-3">
                                <AlertCircle className="h-5 w-5 flex-shrink-0" /> {error}
                            </div>
                        )}
                        {success && (
                            <div className="mb-6 p-4 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-emerald-100 flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 flex-shrink-0" /> {success}
                            </div>
                        )}

                        {/* ── STEP 1: Email ── */}
                        {step === 1 && (
                            <div className="space-y-6 animate-in fade-in duration-500">
                                <div className="text-center mb-4">
                                    <h3 className="text-base font-bold text-gray-800 mb-2">Enter Your Email</h3>
                                    <p className="text-xs text-gray-400 font-medium">
                                        We'll send you a 6-digit code to verify your identity
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">REGISTERED EMAIL *</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your registered email"
                                            className="w-full p-3 pl-12 bg-indigo-50/50 border border-transparent rounded-xl text-sm font-bold focus:ring-1 focus:ring-purple-200 transition outline-none"
                                        />
                                    </div>
                                </div>

                                <button
                                    onClick={handleSendEmail}
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition shadow-lg shadow-purple-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Sending Code...
                                        </>
                                    ) : (
                                        <>Send Code <ArrowRight className="h-4 w-4" /></>
                                    )}
                                </button>
                            </div>
                        )}

                        {/* ── STEP 2: Verify Code ── */}
                        {step === 2 && (
                            <div className="space-y-6 animate-in fade-in duration-500">
                                <div className="text-center mb-4">
                                    <h3 className="text-base font-bold text-gray-800 mb-2">Verify Code</h3>
                                    <p className="text-xs text-gray-400 font-medium">
                                        Enter the 6-digit code sent to <span className="text-purple-600 font-bold">{email}</span>
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">VERIFICATION CODE *</label>
                                    <div className="relative">
                                        <Shield className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            maxLength="6"
                                            value={otpCode}
                                            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                                            placeholder="Enter 6-digit code"
                                            className="w-full p-3 pl-12 bg-indigo-50/50 border border-transparent rounded-xl text-sm font-bold tracking-[0.5em] focus:ring-1 focus:ring-purple-200 transition outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        onClick={() => { setStep(1); setError(''); setSuccess(''); }}
                                        className="flex-1 py-3 border border-gray-200 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-50 transition flex items-center justify-center gap-2"
                                    >
                                        <ArrowLeft className="h-4 w-4" /> Back
                                    </button>
                                    <button
                                        onClick={handleVerifyCode}
                                        disabled={isSubmitting}
                                        className="flex-[2] py-3 bg-purple-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-purple-700 transition shadow-lg shadow-purple-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Verifying...
                                            </>
                                        ) : (
                                            <>Verify Code <CheckCircle2 className="h-4 w-4" /></>
                                        )}
                                    </button>
                                </div>
                                <p className="text-center text-[10px] text-gray-400">
                                    Didn't get the code? <button onClick={handleSendEmail} className="text-purple-600 font-bold hover:underline">Resend email</button>
                                </p>
                            </div>
                        )}

                        {/* ── STEP 3: New Password ── */}
                        {step === 3 && (
                            <div className="space-y-6 animate-in fade-in duration-500">
                                <div className="text-center mb-4">
                                    <h3 className="text-base font-bold text-gray-800 mb-2">Create New Password</h3>
                                    <p className="text-xs text-gray-400 font-medium">
                                        Verification complete. Choose a secure new password.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">NEW PASSWORD *</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                            <input
                                                type="password"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                placeholder="Enter new password (min 6 chars)"
                                                className="w-full p-3 pl-12 bg-indigo-50/50 border border-transparent rounded-xl text-sm font-bold focus:ring-1 focus:ring-purple-200 transition outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">CONFIRM PASSWORD *</label>
                                        <div className="relative">
                                            <Shield className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                            <input
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="Re-enter new password"
                                                className="w-full p-3 pl-12 bg-indigo-50/50 border border-transparent rounded-xl text-sm font-bold focus:ring-1 focus:ring-purple-200 transition outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={handleResetPassword}
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-[#059669] text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#047857] transition shadow-lg shadow-emerald-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            Resetting...
                                        </>
                                    ) : (
                                        <>Reset Password <KeyRound className="h-4 w-4" /></>
                                    )}
                                </button>
                            </div>
                        )}

                        {/* Security Notice */}
                        <div className="mt-8 bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-start gap-3">
                            <Shield className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                            <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                                Your password reset is processed securely. Code verification adds an extra layer of protection to your account.
                            </p>
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-xs text-gray-400 font-medium">
                    Remember your password? <Link to="/login" className="text-purple-600 font-bold hover:underline">Login here</Link>
                </p>
            </div>
        </div>
    );
}