'use client';

import { Phone, MessageCircle } from 'lucide-react';

interface BottomActionBarProps {
    price: number;
    contactNumber: string;
}

export default function BottomActionBar({ price, contactNumber }: BottomActionBarProps) {
    const whatsappLink = `https://wa.me/91${contactNumber}?text=${encodeURIComponent(`Hi, I saw your property on KotaRooms.`)}`;
    const platformNumber = '9876543210';

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t z-50 lg:hidden flex gap-4 items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] safe-area-bottom">
            <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase font-semibold">Rent/Month</p>
                <p className="text-xl font-bold text-primary">₹{price.toLocaleString()}</p>
            </div>
            <div className="flex gap-3">
                <a
                    href={`tel:+91${platformNumber}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-primary/10 text-primary border border-primary/20 py-3 rounded-xl font-bold active:scale-95 transition-transform"
                >
                    <Phone className="h-4 w-4" /> Call
                </a>
                <a
                    href={`https://wa.me/91${platformNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-green-600/20 active:scale-95 transition-transform"
                >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
            </div>
        </div>
    );
}
