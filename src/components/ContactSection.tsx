'use client';

import { Phone, MessageCircle, CalendarCheck, ShieldCheck } from 'lucide-react';
import BookingModal from './BookingModal';
import { useState } from 'react';

interface ContactSectionProps {
    propertyTitle: string;
    propertyId: string;
    contactNumber: string;
    price: number;
    securityDeposit: number;
}

export default function ContactSection({ propertyTitle, propertyId, contactNumber, price, securityDeposit }: ContactSectionProps) {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <div className="sticky top-24 bg-card border rounded-2xl p-6 shadow-sm space-y-6">
            <div>
                <span className="text-muted-foreground text-sm">Monthly Rent</span>
                <div className="flex items-end gap-1">
                    <span className="text-3xl font-bold text-primary">₹{price}</span>
                    <span className="text-sm text-muted-foreground mb-1">/mo</span>
                </div>
                {securityDeposit > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">Security Deposit: ₹{securityDeposit}</p>
                )}
            </div>

            <hr className="border-border" />

            <div className="space-y-3">
                <p className="text-sm font-medium">Contact KotaRooms</p>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                        <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="font-semibold">KotaRooms Team</p>
                        <p className="text-xs text-muted-foreground">Official Support</p>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                {/* Book Visit Button (New) */}
                <button
                    onClick={() => setIsBookingOpen(true)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 active:scale-95"
                >
                    <CalendarCheck className="h-4 w-4" /> Book a Visit
                </button>

                <div className="grid grid-cols-2 gap-3">
                    <a
                        href={`tel:+91${contactNumber}`}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
                    >
                        <Phone className="h-4 w-4" /> Call
                    </a>
                    <a
                        href={`https://wa.me/91${contactNumber}?text=${encodeURIComponent(`Hi, I'm interested in "${propertyTitle}" (Ref: KR-${propertyId}). Is it available?`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-600 text-white font-bold hover:bg-green-700 transition-colors"
                    >
                        <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                </div>
            </div>

            <p className="text-xs text-center text-muted-foreground">
                Mention "KotaRooms" when you call for best deal.
            </p>

            <BookingModal
                isOpen={isBookingOpen}
                onClose={() => setIsBookingOpen(false)}
                propertyTitle={propertyTitle}
                propertyId={propertyId}
            />
        </div>
    );
}
