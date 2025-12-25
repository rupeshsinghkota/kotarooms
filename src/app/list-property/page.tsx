'use client';

import { areas } from '@/lib/data';
import { useState } from 'react';
import { CheckCircle2, Loader2, Building2, UserCircle, Phone, MapPin } from 'lucide-react';

export default function ListPropertyPage() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_LANDLORD || 'https://script.google.com/macros/s/AKfycbxFydSdXU15_uyAGMjrt8CYv4ZlhnrLQ6C8-uXLJYIr8JEpk0XB9NuRme19_vp_gkq0/exec';

            // Send data to Google Sheets
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Important for Google Sheets
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            setSubmitted(true);
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="container mx-auto px-4 py-20 min-h-[60vh] flex flex-col items-center justify-center text-center max-w-lg animate-fade-in-up">
                <div className="bg-green-100 dark:bg-green-900/30 p-6 rounded-full mb-6 shadow-xl shadow-green-200 dark:shadow-green-900/20">
                    <CheckCircle2 className="h-16 w-16 text-green-600 dark:text-green-400" />
                </div>
                <h1 className="text-3xl font-extrabold mb-4">You're All Set!</h1>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                    Your request has been saved in our system. <br />
                    <span className="font-semibold text-foreground">Our Field Agent will visit your property within 24 hours</span> to verify details and take professional photos (FREE of cost).
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary hover:text-primary/80 font-bold text-lg underline underline-offset-4 transition-colors"
                >
                    List another property
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-2xl mx-auto">
                <div className="mb-10 text-center space-y-4">
                    <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm uppercase tracking-wide">Owner Onboarding</span>
                    <h1 className="text-4xl font-extrabold tracking-tight">List Your Property for Free</h1>
                    <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                        Fill this simple form. Our agent will visit you, verify features, and list your property on KotaRooms.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 bg-card border p-8 md:p-10 rounded-3xl shadow-lg relative overflow-hidden">
                    {/* Decorative Top Border */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-400" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold flex items-center gap-2">
                                <UserCircle className="h-4 w-4 text-primary" /> Owner Name
                            </label>
                            <input
                                name="ownerName"
                                type="text"
                                required
                                placeholder="e.g., Rajesh Sharma"
                                className="w-full p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold flex items-center gap-2">
                                <Phone className="h-4 w-4 text-primary" /> Mobile Number
                            </label>
                            <input
                                name="mobile"
                                type="tel"
                                required
                                placeholder="98765 43210"
                                minLength={10}
                                maxLength={10}
                                className="w-full p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-primary" /> Property Name / Address
                        </label>
                        <input
                            name="address"
                            type="text"
                            required
                            placeholder="e.g., Sharma Residency, Plot 123, Talwandi"
                            className="w-full p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-primary" /> Area
                            </label>
                            <select name="area" className="w-full p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none cursor-pointer">
                                {areas.map(area => (
                                    <option key={area} value={area}>{area}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold">Property Type</label>
                            <select name="type" className="w-full p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none cursor-pointer">
                                <option value="Hostel">Hostel</option>
                                <option value="PG">PG</option>
                                <option value="Flat">Flat</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold">Expected Monthly Rent (approx)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">₹</span>
                            <input
                                name="rent"
                                type="number"
                                required
                                placeholder="12000"
                                className="w-full p-4 pl-8 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" /> Submitting...
                                </>
                            ) : (
                                "Schedule Free Agent Visit"
                            )}
                        </button>
                        {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
                    </div>

                    <div className="bg-accent/30 p-4 rounded-xl text-center space-y-1">
                        <p className="text-sm font-semibold text-primary">Zero Fees. No Hidden Charges.</p>
                        <p className="text-xs text-muted-foreground">
                            We only charge a small one-time listing fee after you get a tenant.
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
