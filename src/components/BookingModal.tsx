'use client';

import { useState } from 'react';
import { CalendarCheck, Loader2, X } from 'lucide-react';
import { SCRIPT_URL } from '@/lib/api';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    propertyTitle: string;
    propertyId: string;
}

export default function BookingModal({ isOpen, onClose, propertyTitle, propertyId }: BookingModalProps) {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const payload = {
            formType: 'booking',
            name: formData.get('name'),
            phone: formData.get('phone'),
            message: formData.get('message'),
            propertyRef: `KR-${propertyId}`
        };

        try {
            await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            setSubmitted(true);
        } catch (error) {
            console.error('Booking failed', error);
            alert('Something went wrong. Please try WhatsApp instead.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
            <div className="bg-background w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-accent rounded-full text-muted-foreground transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                {!submitted ? (
                    <>
                        <div className="mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <CalendarCheck className="h-5 w-5 text-primary" /> Book a Visit
                            </h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                Interested in <strong>{propertyTitle}</strong>? Leave your details and we'll schedule a visit.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Your Name</label>
                                <input name="name" required placeholder="Student Name" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Phone Number</label>
                                <input name="phone" type="tel" required placeholder="10-digit Mobile Number" className="w-full p-3 rounded-lg border bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Message (Optional)</label>
                                <textarea name="message" rows={2} placeholder="Any specific questions?" className="w-full p-3 rounded-lg border bg-background" />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                            >
                                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                                {loading ? 'Sending Request...' : 'Confirm Request'}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="py-10 text-center space-y-4">
                        <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                            <CalendarCheck className="h-8 w-8 text-green-600 dark:text-green-400" />
                        </div>
                        <h2 className="text-2xl font-bold">Request Sent!</h2>
                        <p className="text-muted-foreground">
                            Our team has received your request for <strong>KR-{propertyId}</strong>. We will call you shortly to confirm the time.
                        </p>
                        <button onClick={onClose} className="text-primary font-bold hover:underline">
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
