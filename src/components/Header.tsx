'use client';

import Link from 'next/link';
import { Menu, Home, Building2, Phone, Search, X } from 'lucide-react';
import { useState } from 'react';
import SearchAutocomplete from './SearchAutocomplete';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <header className="fixed top-0 z-50 w-full border-b border-white/10 glass">
            <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 font-extrabold text-2xl tracking-tight text-primary hover:opacity-80 transition-opacity">
                    <Building2 className="h-8 w-8" />
                    <span>KotaRooms</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    <Link href="/" className="text-sm font-semibold text-foreground/80 hover:text-primary hover:bg-accent/50 px-4 py-2 rounded-full transition-all">
                        Home
                    </Link>
                    <Link href="/search" className="text-sm font-semibold text-foreground/80 hover:text-primary hover:bg-accent/50 px-4 py-2 rounded-full transition-all">
                        Find Rooms
                    </Link>
                    <Link href="/list-property" className="text-sm font-semibold text-foreground/80 hover:text-primary hover:bg-accent/50 px-4 py-2 rounded-full transition-all">
                        List Property
                    </Link>
                </nav>

                {/* CTA Button */}
                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="p-2 hover:bg-accent rounded-full transition-colors text-foreground/70"
                    >
                        <Search className="h-5 w-5" />
                    </button>
                    <Link
                        href="/list-property"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all transform hover:-translate-y-0.5"
                    >
                        List for Free
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 hover:bg-accent rounded-full transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t bg-background/95 backdrop-blur-xl absolute w-full left-0 animate-slide-in-right">
                    <div className="container mx-auto px-4 py-6 flex flex-col gap-2">
                        <Link
                            href="/"
                            className="flex items-center gap-3 text-base font-medium p-4 rounded-xl hover:bg-accent"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <Home className="h-5 w-5 text-muted-foreground" /> Home
                        </Link>
                        <Link
                            href="/search"
                            className="flex items-center gap-3 text-base font-medium p-4 rounded-xl hover:bg-accent"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <Search className="h-5 w-5 text-muted-foreground" /> Find Rooms
                        </Link>
                        <Link
                            href="/list-property"
                            className="flex items-center gap-3 text-base font-medium p-4 rounded-xl hover:bg-accent"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <Phone className="h-5 w-5 text-muted-foreground" /> List Property
                        </Link>
                        <Link
                            href="/list-property"
                            className="mt-4 bg-primary text-primary-foreground text-center py-3 rounded-xl font-bold"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            List for Free
                        </Link>
                    </div>
                </div>
            )}

            {/* Search Modal */}
            {isSearchOpen && (
                <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in">
                    <div className="w-full max-w-2xl animate-in slide-in-from-top-4">
                        <div className="flex justify-end mb-4">
                            <button
                                onClick={() => setIsSearchOpen(false)}
                                className="text-white hover:bg-white/10 p-2 rounded-full transition-colors"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>
                        <SearchAutocomplete
                            placeholder="Search area or coaching..."
                            onSearch={() => setIsSearchOpen(false)}
                        />
                    </div>
                </div>
            )}
        </header>
    );
}
