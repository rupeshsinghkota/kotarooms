import { areas } from '@/lib/data';
import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';

export default function AreaGrid() {
    return (
        <section className="py-12 md:py-20 bg-accent/5">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Popular Areas</h2>
                        <p className="text-muted-foreground">Students prefer living in these locations</p>
                    </div>
                    <Link href="/search" className="hidden sm:flex items-center gap-2 text-primary font-medium hover:underline">
                        View all areas <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                    {areas.map((area) => (
                        <Link
                            key={area}
                            href={`/search?area=${encodeURIComponent(area)}`}
                            className="group bg-card hover:bg-card/80 border p-3 md:p-6 rounded-2xl transition-all hover:shadow-lg flex flex-col items-center md:items-start gap-2 md:gap-4 text-center md:text-left"
                        >
                            <div className="p-2 md:p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                                <MapPin className="h-4 w-4 md:h-6 md:w-6" />
                            </div>
                            <div className="w-full">
                                <h3 className="font-semibold text-xs md:text-lg leading-tight md:leading-snug break-words">{area}</h3>
                                <p className="text-[10px] md:text-sm text-muted-foreground mt-1 hidden md:block">Explore rooms & PGs</p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-8 sm:hidden text-center">
                    <Link href="/search" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
                        View all areas <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
