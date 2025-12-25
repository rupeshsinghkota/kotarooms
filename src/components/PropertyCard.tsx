import { Property } from '@/lib/data';
import { MapPin, Wifi, Wind, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface PropertyCardProps {
    property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
    return (
        <Link href={`/room/${property.id}`} className="group relative block bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 transform hover:-translate-y-2 border border-transparent hover:border-primary/10">
            {/* Image Area */}
            <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                {/* Placeholder Gradient if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 group-hover:scale-110 transition-transform duration-700 ease-out">
                    {property.images?.[0] && (
                        <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="text-muted-foreground font-semibold flex items-center gap-2 text-primary bg-white/80 dark:bg-black/80 px-4 py-2 rounded-full backdrop-blur-sm shadow-sm opacity-100 transform translate-y-0 relative z-10">
                        View Gallery
                    </span>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-white/90 dark:bg-black/60 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide shadow-sm border border-white/20">
                        {property.type}
                    </span>
                    {property.available && (
                        <span className="bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide shadow-sm animate-pulse-slow border border-white/20">
                            Available
                        </span>
                    )}
                </div>

                <div className="absolute bottom-4 left-4">
                    <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10">
                        {property.gender}
                    </span>
                </div>
            </div>

            {/* Content Area */}
            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors line-clamp-1">{property.title}</h3>
                    <ArrowUpRight className="h-5 w-5 text-primary opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                </div>

                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span className="line-clamp-1 group-hover:text-foreground transition-colors">{property.area} • {property.nearbyCoachings[0]?.distance} from {property.nearbyCoachings[0]?.name}</span>
                </div>

                <div className="flex gap-2 mb-6 flex-wrap">
                    {property.features.slice(0, 3).map((feature, i) => (
                        <span key={i} className="bg-accent/50 text-accent-foreground text-xs font-semibold px-2.5 py-1 rounded-lg border border-transparent group-hover:border-accent-foreground/5 transition-colors">
                            {feature}
                        </span>
                    ))}
                    {property.features.length > 3 && (
                        <span className="bg-accent/50 text-accent-foreground text-xs font-semibold px-2.5 py-1 rounded-lg">
                            +{property.features.length - 3}
                        </span>
                    )}
                </div>

                <div className="pt-4 border-t border-dashed border-gray-200 dark:border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Rent starts at</p>
                        <p className="flex items-baseline gap-1">
                            <span className="text-2xl font-extrabold text-foreground group-hover:text-primary transition-colors">₹{property.price.toLocaleString()}</span>
                            <span className="text-sm text-muted-foreground">/mo</span>
                        </p>
                    </div>
                    <button className="bg-primary text-white hover:bg-primary/90 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95">
                        View Details
                    </button>
                </div>
            </div>
        </Link>
    );
}
