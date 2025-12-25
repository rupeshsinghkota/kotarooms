'use client';

import { MessageCircle, CalendarCheck } from 'lucide-react';
import { useState } from 'react';
import BookingModal from './BookingModal';

interface BottomActionBarProps {
    price: number;
    contactNumber: string;
    propertyTitle?: string;
    propertyId?: string;
}

export default function BottomActionBar({ price, contactNumber, propertyTitle, propertyId }: BottomActionBarProps) {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const message = propertyTitle && propertyId
        ? `Hi, I'm interested in "${propertyTitle}" (ID: KR-${propertyId}, ₹${price.toLocaleString()}/month) on KotaRooms. Is it available?`
        : `Hi, I saw your property on KotaRooms.`;

    const whatsappLink = `https://wa.me/91${contactNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className="fixed bottom-0 left-0 right-0 p-3 sm:p-4 bg-background/95 backdrop-blur-sm border-t z-50 lg:hidden flex gap-2 sm:gap-3 items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
            <div className="flex-shrink-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase font-semibold">Rent/Month</p>
                <p className="text-lg sm:text-xl font-bold text-primary">₹{price.toLocaleString()}</p>
            </div>
            <div className="flex gap-2 sm:gap-3 flex-1">
                <button
                    onClick={() => setIsBookingOpen(true)}
                    className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-primary text-white px-2 py-2 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-primary/20 active:scale-95 transition-transform"
                >
                    <CalendarCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="hidden xs:inline sm:inline">Book Visit</span>
                    <span className="xs:hidden">Book</span>
                </button>
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 bg-green-600 text-white px-2 py-2 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-green-600/20 active:scale-95 transition-transform"
                >
                    <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>WhatsApp</span>
                </a>
            </div>

            {propertyTitle && propertyId && (
                <BookingModal
                    isOpen={isBookingOpen}
                    onClose={() => setIsBookingOpen(false)}
                    propertyTitle={propertyTitle}
                    propertyId={propertyId}
                />
            )}
        </div>
    );
}
