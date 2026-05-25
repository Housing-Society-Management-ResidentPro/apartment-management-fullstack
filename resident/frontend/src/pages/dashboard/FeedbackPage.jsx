import React, { useState } from 'react';
import {
    MessageSquare, Star, Send,
    CheckCircle2, Info
} from 'lucide-react';
import { useFeedback } from '../../context/FeedbackContext';

export default function FeedbackPage() {
    const { addFeedback } = useFeedback();
    const [name, setName] = useState('resident');
    const [email, setEmail] = useState('resident@demo.com');
    const [rating, setRating] = useState(5);
    const [message, setMessage] = useState('');
    const [phone, setPhone] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [validationError, setValidationError] = useState('');

    const getRatingLabel = (val) => {
        if (val === 5) return "Excellent!";
        if (val === 4) return "Very Good!";
        if (val === 3) return "Good";
        if (val === 2) return "Fair";
        if (val === 1) return "Poor";
        return "";
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setValidationError('');
        if (message.length < 10) {
            setValidationError("Feedback must be at least 10 characters.");
            setTimeout(() => setValidationError(''), 4000);
            return;
        }

        addFeedback({
            name: name || "Resident",
            email: email || "resident@demo.com",
            phone: phone || "Not provided",
            flat: "A-101",
            rating: rating,
            message: message
        });

        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setMessage('');
        setPhone('');
        setRating(5);
    };

    return (
        <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in duration-700 pb-20 font-sans">
            {/* Page Header */}
            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Share Your Feedback</h1>
                <p className="text-sm text-gray-500 font-medium">
                    We value your opinion. Help us improve our community services by sharing your thoughts and suggestions.
                </p>
            </div>

            {/* Main Feedback Form Card */}
            <div className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">
                {/* Card Header */}
                <div className="bg-purple-50/30 px-8 py-4 border-b border-purple-100 flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-bold text-gray-700">Submit Feedback</span>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    {/* Validation Error */}
                    {validationError && (
                        <div className="p-3 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-red-100 flex items-center gap-2 animate-in fade-in duration-300">
                            <Info className="h-4 w-4 flex-shrink-0" />
                            {validationError}
                        </div>
                    )}
                    {/* User Info Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-purple-50/20 rounded-xl border border-purple-50">
                        <div className="space-y-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-tight">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none border-b border-gray-200 focus:border-purple-400 transition-colors py-1 px-2 -ml-2 rounded-sm"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-tight">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent text-sm font-bold text-gray-700 outline-none border-b border-gray-200 focus:border-purple-400 transition-colors py-1 px-2 -ml-2 rounded-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-gray-600 uppercase tracking-tight">Phone Number (Optional)</label>
                        <input
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91"
                            className="w-full h-11 px-4 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium outline-none focus:border-purple-200"
                        />
                    </div>

                    {/* Rating Section */}
                    <div className="space-y-3">
                        <label className="text-[11px] font-bold text-gray-600 uppercase tracking-tight block">Rate Your Experience *</label>
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setRating(s)}
                                    className="p-1 transition-all duration-200 hover:scale-110 active:scale-95 group"
                                >
                                    <Star
                                        size={32}
                                        strokeWidth={1.5}
                                        color={rating >= s ? "#fbbf24" : "#cbd5e1"}
                                        fill={rating >= s ? "#fbbf24" : "transparent"}
                                        className="transition-colors duration-200 group-hover:drop-shadow-[0_0_8px_rgba(251,191,36,0.2)]"
                                    />
                                </button>
                            ))}
                            <span className="ml-4 text-base font-black text-gray-700">{rating} / 5</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-purple-500 animate-pulse"></div>
                            <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">{getRatingLabel(rating)}</p>
                        </div>
                    </div>

                    {/* Feedback Textarea */}
                    <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-gray-600 uppercase tracking-tight block">Your Feedback *</label>
                        <textarea
                            rows="6"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell us about your experience, suggestions, or any issues you'd like to report..."
                            className="w-full p-6 bg-white border border-gray-200 rounded-xl text-sm font-medium outline-none focus:border-purple-300 transition-colors resize-none"
                            required
                        ></textarea>
                        <div className="flex justify-between">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Minimum 10 characters</p>
                            {submitted && (
                                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest animate-pulse">Feedback Transmitted!</p>
                            )}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full h-12 bg-gradient-to-r from-purple-600 via-purple-600 to-red-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:opacity-90 transition flex items-center justify-center gap-3 shadow-lg shadow-purple-100"
                    >
                        <Send className="h-4 w-4" /> Submit Feedback
                    </button>
                </form>
            </div>

            {/* Info Card */}
            <div className="bg-blue-50/50 border border-blue-100 p-6 rounded-xl flex gap-4">
                <div className="mt-0.5">
                    <MessageSquare className="h-4 w-4 text-blue-500" />
                </div>
                <div className="space-y-1.5 focus-within:">
                    <h4 className="text-sm font-bold text-blue-900 leading-none">Your Voice Matters</h4>
                    <p className="text-[11px] text-blue-700/70 font-bold leading-relaxed">
                        Your feedback helps the admin team understand resident needs and improve community services. All feedbacks are reviewed promptly and taken into consideration for future improvements.
                    </p>
                </div>
            </div>
        </div>
    );
}
