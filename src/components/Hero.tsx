'use client';

import { MapPin, Sparkles, ShieldCheck } from 'lucide-react';
import SearchAutocomplete from './SearchAutocomplete';

export default function Hero() {
    return (
        <div className="relative min-h-[65vh] md:min-h-[90vh] flex flex-col justify-center overflow-hidden py-16 md:py-0">
            {/* Abstract Background Shapes & Image */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute inset-0 bg-black/60 z-[1] backdrop-blur-[3px]" />
                <img src="/hero-bg.png" alt="KotaRooms Life" className="absolute inset-0 w-full h-full object-cover" />

                {/* Grid Pattern Overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] z-[2] animate-[move-background_20s_linear_infinite]"
                    style={{
                        backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                    }}
                ></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                {/* Floating Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-white/20 backdrop-blur-md shadow-sm text-sm font-medium text-primary mb-8 animate-fade-in-up hover:bg-accent/70 transition-colors cursor-default">
                    <Sparkles className="h-4 w-4 fill-current" />
                    <span>India's #1 Student Housing Platform</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 leading-[1.1] animate-fade-in-up shadow-sm drop-shadow-lg" style={{ animationDelay: '0.1s' }}>
                    Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-300 relative inline-block">
                        Dream Room
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-400 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                        </svg>
                    </span> <br className="hidden md:block" /> in Kota Today.
                </h1>

                <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up font-medium drop-shadow-md" style={{ animationDelay: '0.2s' }}>
                    Avoid brokerage. Stay safe. Verified hostels and PGs near Allen, Resonance, and Motion.
                </p>

                {/* Elevated Search Bar */}
                <div className="animate-fade-in-up max-w-3xl mx-auto relative group z-50" style={{ animationDelay: '0.3s' }}>
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full opacity-30 group-hover:opacity-50 blur transition duration-500"></div>
                    <div className="relative z-50">
                        <SearchAutocomplete
                            placeholder="Search area or coaching (e.g. Allen Samarth, Talwandi)..."
                        />
                    </div>
                </div>

                {/* Trust Stats */}
                <div className="mt-12 md:mt-20 flex flex-wrap gap-4 md:gap-16 justify-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                    <div className="flex items-center gap-4">
                        <div className="bg-green-100 dark:bg-green-900/30 p-2 md:p-3 rounded-2xl">
                            <ShieldCheck className="h-6 w-6 md:h-8 md:w-8 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="text-left">
                            <p className="font-bold text-xl md:text-2xl heading-font">100%</p>
                            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">Verified</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 md:p-3 rounded-2xl">
                            <MapPin className="h-6 w-6 md:h-8 md:w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="text-left">
                            <p className="font-bold text-xl md:text-2xl heading-font">50+</p>
                            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">Areas</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-orange-100 dark:bg-orange-900/30 p-2 md:p-3 rounded-2xl">
                            <Sparkles className="h-6 w-6 md:h-8 md:w-8 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div className="text-left">
                            <p className="font-bold text-xl md:text-2xl heading-font">Zero</p>
                            <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">Brokerage</p>
                        </div>
                    </div>
                </div>

                {/* Hero Image Collage - Hidden on small mobile to save vertical space if user desires, but keeping for now with reduced margin */}
                <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto opacity-50 hover:opacity-100 transition-opacity duration-700 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl skew-y-3 transform translate-y-8">
                        <img src="/room-modern.png" alt="Modern Room" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl -skew-y-3">
                        <img src="/room-pg-girls.png" alt="Girls PG" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl skew-y-3 transform translate-y-12">
                        <img src="/room-hostel-boys.png" alt="Boys Hostel" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl -skew-y-3 transform translate-y-4">
                        <img src="/room-modern.png" alt="Premium PG" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                </div>
            </div>
        </div>
    );
}
