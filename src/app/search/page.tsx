import { areas } from '@/lib/data';
import { fetchProperties } from '@/lib/api';
import { SlidersHorizontal } from 'lucide-react';
import MobileFilter from '@/components/MobileFilter';
import PropertyCard from '@/components/PropertyCard';
import Link from 'next/link';
import { Sidebar } from '@/components/Sidebar';

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{
        q?: string;
        area?: string;
        type?: string;
        gender?: string;
        coaching?: string;
        minPrice?: string;
        maxPrice?: string;
        sort?: string;
    }>;
}) {
    const properties = await fetchProperties();
    const params = await searchParams;
    const areaFilter = params.area;
    const qFilter = params.q?.toLowerCase();
    const typeFilter = params.type;
    const genderFilter = params.gender;
    const coachingFilter = params.coaching; // Name of coaching
    const minPrice = params.minPrice ? Number(params.minPrice) : 0;
    const maxPrice = params.maxPrice ? Number(params.maxPrice) : Infinity;
    const sortOrder = params.sort;

    // Advanced Filtering
    let filteredProperties = properties.filter((p) => {
        let match = true;
        if (areaFilter && p.area !== areaFilter) match = false;
        if (typeFilter && p.type !== typeFilter) match = false;
        if (genderFilter && p.gender !== genderFilter) match = false;
        if (qFilter) {
            const q = qFilter;
            const inTitle = p.title.toLowerCase().includes(q);
            const inArea = p.area.toLowerCase().includes(q);
            const inDesc = (p.description || '').toLowerCase().includes(q);
            const inCoaching = p.nearbyCoachings.some(c => c.name.toLowerCase().includes(q));

            if (!inTitle && !inArea && !inDesc && !inCoaching) match = false;
        }

        // Price Range
        if (p.price < minPrice) match = false;
        if (p.price > maxPrice) match = false;

        // Coaching Filter (Proximity)
        if (coachingFilter) {
            const isNearby = p.nearbyCoachings.some(c => c.name === coachingFilter);
            if (!isNearby) match = false;
        }

        return match;
    });

    // Helper: Parse distance string ("800m", "1.2km") to meters
    const parseDist = (d: string) => {
        if (!d) return 999999;
        const val = d.toLowerCase();
        if (val.includes('km')) return parseFloat(val) * 1000;
        if (val.includes('m')) return parseFloat(val);
        return 999999;
    };

    // Sorting Logic
    // Detect if the search query matches a known coaching name for smart sorting
    let validCoachingForSort = coachingFilter;

    if (!validCoachingForSort && qFilter) {
        // Check if query matches any coaching name loosely
        // We import COACHING_NAMES to check against values, but here in server component we need to access it.
        // We can infer it from properties data if needed or just import it.
        // Let's iterate properties to find if any coaching name matches the query strongly
        const matchedCoaching = properties
            .flatMap(p => p.nearbyCoachings)
            .find(c => c.name.toLowerCase().includes(qFilter));

        if (matchedCoaching) {
            validCoachingForSort = matchedCoaching.name;
        }
    }

    if (validCoachingForSort && !sortOrder) {
        // SMART SORT: If looking for specific coaching, show nearest first by default
        filteredProperties.sort((a, b) => {
            const distA = parseDist(a.nearbyCoachings.find(c => c.name === validCoachingForSort)?.distance || '');
            const distB = parseDist(b.nearbyCoachings.find(c => c.name === validCoachingForSort)?.distance || '');
            return distA - distB;
        });
    } else if (sortOrder === 'price_asc') {
        filteredProperties.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price_desc') {
        filteredProperties.sort((a, b) => b.price - a.price);
    } else if (sortOrder === 'newest') {
        // Assuming higher ID is newer for now, or just reverse default which is usually ID desc
        filteredProperties.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Filters Sidebar (Mobile: Top Bar) */}
                <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
                    <div className="flex items-center justify-between md:block">
                        <h1 className="text-2xl font-bold">Filters</h1>
                        <MobileFilter />
                    </div>

                    <div className="hidden md:block">
                        <Sidebar areas={areas} currentParams={params} />
                    </div>
                </aside>

                {/* Results Grid */}
                <div className="flex-1">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                            {filteredProperties.length} Properties Found
                            {areaFilter && <span> in <span className="text-primary">{areaFilter}</span></span>}
                            {qFilter && <span> matching "{qFilter}"</span>}
                        </h2>
                    </div>

                    {filteredProperties.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProperties.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 border-2 border-dashed rounded-xl">
                            <p className="text-muted-foreground">No properties found matching your criteria.</p>
                            <Link href="/search" className="text-primary font-bold hover:underline mt-2 inline-block">
                                Clear Filters
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
