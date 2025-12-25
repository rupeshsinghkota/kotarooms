'use client';

import { useRouter } from 'next/navigation';
import { COACHING_NAMES } from '@/lib/api';
import { useState, useEffect } from 'react';

interface SidebarProps {
    areas: string[];
    currentParams: {
        q?: string;
        area?: string;
        type?: string;
        gender?: string;
        coaching?: string;
        minPrice?: string;
        maxPrice?: string;
        sort?: string;
    };
}

export function Sidebar({ areas, currentParams }: SidebarProps) {
    const router = useRouter();

    // Optimized updateFilter is inside the return block handlers now or not?
    // Wait, I replaced the Return block, but the logic function `updateFilter` is defined BEFORE the return block.
    // I need to update it to use window.location.search or the cleaner implementation.
    // Let's just remove the old updateFilter and define it properly.

    // Actually, simply deleting the lines 13-33 and replacing with nothing (since I'll rely on the one I inline or I should have put it in the previous block).
    // The previous block was "StartLine: 35". So I missed the function body.
    // I will rewrite the function body here.

    /* NO, I will rewrite lines 13-33 */

    const [minPrice, setMinPrice] = useState(currentParams.minPrice || '');
    const [maxPrice, setMaxPrice] = useState(currentParams.maxPrice || '');

    // Sync state with URL params
    useEffect(() => {
        setMinPrice(currentParams.minPrice || '');
        setMaxPrice(currentParams.maxPrice || '');
    }, [currentParams.minPrice, currentParams.maxPrice]);

    const handlePriceApply = () => {
        const params = new URLSearchParams(window.location.search);
        if (minPrice) params.set('minPrice', minPrice); else params.delete('minPrice');
        if (maxPrice) params.set('maxPrice', maxPrice); else params.delete('maxPrice');
        router.push(`/search?${params.toString()}`);
    };

    const updateFilter = (key: string, value: string) => {
        const params = new URLSearchParams(window.location.search); // Use current logic
        // Re-construct to ensure we don't lose other params handled by parent if any, 
        // but sidebar usually controls all. Accessing window.location.search is safer to keep existing non-managed params if any.
        // Actually best to use the props params but simpler to just manipulate the current URL.

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        // Toggle logic for radio-like behavior is already handled by just setting the value.
        // If clicking the same one, we might want to uncheck?
        if (currentParams[key as keyof typeof currentParams] === value) {
            params.delete(key);
        }

        router.push(`/search?${params.toString()}`);
    };

    return (
        <div className="space-y-8 p-6 border rounded-xl bg-card h-fit sticky top-24">

            {/* Sort Order */}
            <div>
                <h3 className="font-semibold mb-3">Sort By</h3>
                <select
                    className="w-full p-2.5 rounded-lg border bg-background text-sm"
                    value={currentParams.sort || ''}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                >
                    <option value="">Recommended</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                </select>
            </div>

            <hr className="border-dashed" />

            {/* Coaching Filter */}
            <div>
                <h3 className="font-semibold mb-3">Near Coaching</h3>
                <select
                    className="w-full p-2.5 rounded-lg border bg-background text-sm"
                    value={currentParams.coaching || ''}
                    onChange={(e) => updateFilter('coaching', e.target.value)}
                >
                    <option value="">Any Institute</option>
                    <option disabled>--- Allen ---</option>
                    {Object.values(COACHING_NAMES).filter(n => n.includes('Allen')).map(name => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                    <option disabled>--- Others ---</option>
                    {Object.values(COACHING_NAMES).filter(n => !n.includes('Allen')).map(name => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
                <p className="text-xs text-muted-foreground mt-2">Shows hostels within walking distance.</p>
            </div>

            <hr className="border-dashed" />

            {/* Price Filter */}
            <div>
                <h3 className="font-semibold mb-3">Monthly Budget</h3>
                <div className="flex items-center gap-2 mb-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="w-full p-2 rounded-lg border bg-background text-sm"
                    />
                    <span className="text-muted-foreground">-</span>
                    <input
                        type="number"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-full p-2 rounded-lg border bg-background text-sm"
                    />
                </div>
                <button
                    onClick={handlePriceApply}
                    className="w-full py-2 text-sm bg-primary/10 text-primary font-bold rounded-lg hover:bg-primary/20 transition-colors"
                >
                    Apply Budget
                </button>
            </div>

            <hr className="border-dashed" />

            {/* Area Filter */}
            <div>
                <h3 className="font-semibold mb-3">Area</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                    {areas.map(area => (
                        <label key={area} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
                            <input
                                type="radio"
                                name="area"
                                className="accent-primary"
                                checked={currentParams.area === area}
                                onChange={() => updateFilter('area', area)}
                                onClick={(e) => {
                                    if (currentParams.area === area) {
                                        e.preventDefault();
                                        updateFilter('area', '');
                                    }
                                }}
                            />
                            {area}
                        </label>
                    ))}
                </div>
            </div>

            {/* Type Filter */}
            <div>
                <h3 className="font-semibold mb-3">Property Type</h3>
                <div className="space-y-2">
                    {['Hostel', 'PG', 'Flat'].map(type => (
                        <label key={type} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
                            <input
                                type="radio"
                                name="type"
                                className="accent-primary"
                                checked={currentParams.type === type}
                                onChange={() => updateFilter('type', type)}
                                onClick={(e) => {
                                    if (currentParams.type === type) {
                                        e.preventDefault();
                                        updateFilter('type', '');
                                    }
                                }}
                            />
                            {type}
                        </label>
                    ))}
                </div>
            </div>

            {/* Gender Filter */}
            <div>
                <h3 className="font-semibold mb-3">Student Type</h3>
                <div className="space-y-2">
                    {['Boys', 'Girls', 'Co-ed'].map(g => (
                        <label key={g} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors">
                            <input
                                type="radio"
                                name="gender"
                                className="accent-primary"
                                checked={currentParams.gender === g}
                                onChange={() => updateFilter('gender', g)}
                                onClick={(e) => {
                                    if (currentParams.gender === g) {
                                        e.preventDefault();
                                        updateFilter('gender', '');
                                    }
                                }}
                            />
                            {g}
                        </label>
                    ))}
                </div>
            </div>

            <button
                onClick={() => router.push('/search')}
                className="w-full py-3 text-sm text-destructive border border-destructive/20 bg-destructive/5 rounded-xl hover:bg-destructive/10 transition-colors font-semibold"
            >
                Reset All Filters
            </button>
        </div>
    );
}
