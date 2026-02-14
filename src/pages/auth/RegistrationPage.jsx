import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Shield, User, ArrowRight, ArrowLeft,
    Check, Building2, CreditCard, Banknote, Smartphone, Receipt,
    Upload, CheckCircle2, AlertCircle, FileText
} from 'lucide-react';

export default function RegistrationPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        fullName: '', email: '', phone: '', dob: '',
        tower: '', flatNumber: '', bhkType: '', paymentMethod: 'cash',
        idProofType: '', idNumber: '', idDocument: null
    });

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleSelect = (name, value) => setFormData({ ...formData, [name]: value });

    const nextStep = () => {
        setError('');
        if (step === 1 && (!formData.fullName || !formData.email || !formData.phone || !formData.dob)) {
            setError('PLEASE FILL IN ALL PERSONAL DETAILS.'); return;
        }
        if (step === 2 && (!formData.tower || !formData.flatNumber || !formData.bhkType || !formData.paymentMethod)) {
            setError('Please complete all property and payment details.'); return;
        }
        setStep(step + 1);
    };

    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.idProofType || !formData.idNumber) {
            setError('Please provide identification details.'); return;
        }
        setSuccess('Registration submitted! Redirecting...');
        setTimeout(() => navigate('/login'), 2000);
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
                <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 border border-purple-400 text-purple-600 rounded-lg text-xs font-bold hover:bg-purple-50 transition">
                    <ArrowLeft className="h-4 w-4" /> Back to Home
                </Link>
            </nav>

            <div className="flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-[650px] bg-white rounded-3xl shadow-[0_0_50px_rgba(147,51,234,0.1)] overflow-hidden border border-purple-50">
                    {/* Header Gradient */}
                    <div className="bg-gradient-to-r from-[#9333ea] via-[#c026d3] to-[#ef4444] p-10 text-center text-white relative">
                        <h1 className="text-2xl font-bold mb-2">Register Your Flat</h1>
                        <p className="text-[10px] uppercase font-bold tracking-widest opacity-90">Step {step} of 3 • CommunityHub Pro</p>
                    </div>

                    <div className="p-8 lg:p-14">
                        {/* Step Indicator */}
                        <div className="flex justify-center items-center mb-12">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? (step > 1 ? 'bg-emerald-500 text-white' : 'bg-purple-600 text-white shadow-xl shadow-purple-200') : 'bg-gray-100 text-gray-400'}`}>
                                {step > 1 ? <Check className="h-4 w-4" /> : '01'}
                            </div>
                            <div className={`h-[2px] w-12 mx-2 ${step >= 2 ? 'bg-emerald-500' : 'bg-gray-100'}`}></div>

                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? (step > 2 ? 'bg-emerald-500 text-white' : 'bg-purple-600 text-white shadow-xl shadow-purple-200') : 'bg-gray-100 text-gray-400'}`}>
                                {step > 2 ? <Check className="h-4 w-4" /> : '2'}
                            </div>
                            <div className={`h-[2px] w-12 mx-2 ${step >= 3 ? 'bg-emerald-500' : 'bg-gray-100'}`}></div>

                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step === 3 ? 'bg-purple-600 text-white shadow-xl shadow-purple-200' : 'bg-gray-100 text-gray-400'}`}>
                                3
                            </div>
                        </div>

                        {error && (
                            <div className="mb-8 p-4 bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-xl border border-red-100 flex items-center gap-3">
                                <AlertCircle className="h-5 w-5" /> {error}
                            </div>
                        )}

                        {step === 1 && (
                            <div className="space-y-8 animate-in fade-in duration-500">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                                        <User className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-gray-800 tracking-tight leading-none">Personal Details</h2>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Verification starts here</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { label: 'FULLNAME', name: 'fullName', type: 'text' },
                                        { label: 'EMAIL', name: 'email', type: 'email' },
                                        { label: 'PHONE', name: 'phone', type: 'tel' }
                                    ].map((field) => (
                                        <div key={field.name} className="space-y-1.5">
                                            <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">{field.label} *</label>
                                            <input
                                                name={field.name}
                                                type={field.type}
                                                placeholder={`Enter your ${field.label.toLowerCase()}`}
                                                className="w-full p-3 bg-indigo-50/50 border border-transparent rounded-xl text-sm font-bold focus:ring-1 focus:ring-purple-200 transition outline-none"
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    ))}
                                    <div className="space-y-1.5">
                                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">DATE OF BIRTH *</label>
                                        <input name="dob" type="date" className="w-full p-3 bg-indigo-50/50 border border-transparent rounded-xl text-sm font-bold focus:ring-1 focus:ring-purple-200 transition outline-none" value={formData.dob} onChange={handleChange} />
                                        <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest px-1">Must be 18+ to register</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="space-y-8 animate-in fade-in duration-500">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-gray-800 tracking-tight leading-none">Flat Selection & Payment</h2>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Choose your flat and payment method</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-600">Tower *</label>
                                        <select name="tower" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm appearance-none outline-none focus:ring-1 focus:ring-purple-200" value={formData.tower} onChange={handleChange}>
                                            <option value="">Select tower</option>
                                            <option value="Tower A">Tower A</option>
                                            <option value="Tower B">Tower B</option>
                                            <option value="Tower C">Tower C</option>
                                            <option value="Tower D">Tower D</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-600">Flat Number *</label>
                                        <select name="flatNumber" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm appearance-none outline-none focus:ring-1 focus:ring-purple-200" value={formData.flatNumber} onChange={handleChange}>
                                            <option value="">Select flat number</option>
                                            <option value="101">Flat 101</option>
                                            <option value="102">Flat 102</option>
                                            <option value="203">Flat 203</option>
                                            <option value="304">Flat 304</option>
                                            <option value="405">Flat 405</option>
                                        </select>
                                        <p className="text-[9px] text-gray-400 font-bold">8 flats available</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-600">BHK Type *</label>
                                        <select name="bhkType" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm appearance-none outline-none focus:ring-1 focus:ring-purple-200" value={formData.bhkType} onChange={handleChange}>
                                            <option value="">Select BHK type</option>
                                            <option value="1 BHK">1 BHK</option>
                                            <option value="2 BHK">2 BHK</option>
                                            <option value="3 BHK">3 BHK</option>
                                            <option value="4 BHK">4 BHK</option>
                                        </select>
                                    </div>

                                    <div className="space-y-3 pt-2">
                                        <label className="text-[10px] font-bold text-gray-600">Payment Method *</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            {[
                                                { id: 'card', name: 'Card', icon: CreditCard, sub: 'Credit/Debit' },
                                                { id: 'upi', name: 'UPI', icon: Smartphone, sub: 'GPay, PhonePe' },
                                                { id: 'banking', name: 'Net Banking', icon: Banknote, sub: 'All Banks' },
                                                { id: 'cash', name: 'Cash', icon: CreditCard, sub: 'Pay in person' }
                                            ].map((m) => (
                                                <div
                                                    key={m.id}
                                                    onClick={() => handleSelect('paymentMethod', m.id)}
                                                    className={`p-3 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${formData.paymentMethod === m.id ? 'border-purple-500 bg-white ring-1 ring-purple-100' : 'border-gray-100 bg-white hover:border-gray-200'}`}
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">
                                                        <m.icon className={`h-4 w-4 ${formData.paymentMethod === m.id ? 'text-purple-600' : 'text-gray-400'}`} />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-bold text-gray-900 leading-none">{m.name}</p>
                                                        <p className="text-[8px] text-gray-400 font-bold mt-1 uppercase tracking-tight">{m.sub}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Summary box */}
                                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 mt-6">
                                        <p className="text-[10px] font-bold text-blue-800">
                                            Selected: <span className="text-blue-600">- Flat ({formData.flatNumber})</span> • Payment via <span className="capitalize">{formData.paymentMethod}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="space-y-8 animate-in fade-in duration-500">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-gray-800 tracking-tight leading-none">ID Proof Verification</h2>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Upload your identification document</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-600">ID Proof Type *</label>
                                        <select name="idProofType" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm appearance-none outline-none focus:ring-1 focus:ring-purple-200" value={formData.idProofType} onChange={handleChange}>
                                            <option value="">Select ID proof type</option>
                                            <option value="Aadhar">Aadhar Card</option>
                                            <option value="Passport">Passport</option>
                                            <option value="Voter ID">Voter ID</option>
                                            <option value="Driving License">Driving License</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-bold text-gray-600">ID Number *</label>
                                        <input name="idNumber" placeholder="Enter ID number" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-purple-200" value={formData.idNumber} onChange={handleChange} />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-bold text-gray-600 block">Upload ID Document * <span className="text-gray-400 font-normal">Accepted formats: JPG, PNG, PDF (Max 5MB)</span></label>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className={`border-2 border-dashed rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${formData.idDocument ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-200 hover:bg-gray-50'}`}
                                        >
                                            <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => setFormData({ ...formData, idDocument: e.target.files[0] })} />
                                            <Upload className={`h-10 w-10 mb-2 ${formData.idDocument ? 'text-purple-600' : 'text-gray-300'}`} />
                                            <p className="text-xs font-bold text-gray-700">{formData.idDocument ? formData.idDocument.name : 'Click to upload or drag and drop'}</p>
                                            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">JPG, PNG or PDF (MAX. 5MB)</p>
                                        </div>
                                    </div>

                                    {/* Confirmation Note */}
                                    <div className="bg-amber-50/50 p-5 rounded-xl border border-amber-100 mt-6">
                                        <p className="text-[11px] text-amber-800 leading-relaxed">
                                            <span className="font-bold">Note:</span> Your ID proof will be verified by the admin. You'll receive a confirmation email once your registration is approved.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Footer Buttons */}
                        <div className="mt-12 pt-6 border-t border-gray-100 flex items-center justify-between">
                            <button
                                type="button"
                                onClick={step === 1 ? () => navigate('/') : prevStep}
                                className="px-6 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50 transition flex items-center gap-2"
                            >
                                <ArrowLeft className="h-4 w-4" /> Back
                            </button>

                            {step < 3 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="px-8 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xs flex items-center gap-2 hover:scale-105 transition shadow-lg shadow-purple-100"
                                >
                                    Next Step <ArrowRight className="h-4 w-4" />
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    onClick={handleSubmit}
                                    className="px-8 py-2.5 bg-[#059669] text-white rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-[#047857] transition-all shadow-lg shadow-emerald-100"
                                >
                                    Submit Registration <CheckCircle2 className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-xs text-gray-400 font-medium">
                    Already registered? <Link to="/login" className="text-purple-600 font-bold hover:underline">Login here</Link>
                </p>
            </div>
        </div>
    );
}
