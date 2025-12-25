'use client';

import { SlidersHorizontal, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { areas } from '@/lib/data';
import { useRouter, useSearchParams } from 'next/navigation';
import { COACHING_NAMES } from '@/lib/api';

export default function MobileFilter() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Local state for filters
    const [area, setArea] = useState(searchParams.get('area') || '');
    const [type, setType] = useState(searchParams.get('type') || '');
    const [gender, setGender] = useState(searchParams.get('gender') || '');
    const [coaching, setCoaching] = useState(searchParams.get('coaching') || '');
    const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
    const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
    const [sort, setSort] = useState(searchParams.get('sort') || '');

    // Sync when modal opens
    useEffect(() => {
        if (isOpen) {
            setArea(searchParams.get('area') || '');
            setType(searchParams.get('type') || '');
            setGender(searchParams.get('gender') || '');
            setCoaching(searchParams.get('coaching') || '');
            setMinPrice(searchParams.get('minPrice') || '');
            setMaxPrice(searchParams.get('maxPrice') || '');
            setSort(searchParams.get('sort') || '');
        }
    }, [isOpen, searchParams]);

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (searchParams.get('q')) params.set('q', searchParams.get('q')!);

        if (area) params.set('area', area);
        if (type) params.set('type', type);
        if (gender) params.set('gender', gender);
        if (coaching) params.set('coaching', coaching);
        if (minPrice) params.set('minPrice', minPrice);
        if (maxPrice) params.set('maxPrice', maxPrice);
        if (sort) params.set('sort', sort);

        router.push(`/search?${params.toString()}`);
        setIsOpen(false);
    };

    const clearFilters = () => {
        setArea('');
        setType('');
        setGender('');
        setCoaching('');
        setMinPrice('');
        setMaxPrice('');
        setSort('');
        router.push('/search');
        setIsOpen(false);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="md:hidden px-4 py-2.5 border rounded-xl bg-card hover:bg-accent transition-colors flex items-center gap-2 text-sm font-bold shadow-sm active:scale-95"
            >
                <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex justify-end animate-fade-in-up">
                    <div className="w-[85vw] max-w-sm bg-background h-full shadow-2xl p-6 overflow-y-auto slide-in-from-right flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">Filters & Sort</h2>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-accent rounded-full">
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-6 flex-1">
                            {/* Sort */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Sort Order</label>
                                <select
                                    className="w-full p-3 rounded-xl border bg-background"
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                >
                                    <option value="">Recommended</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="newest">Newest First</option>
                                </select>
                            </div>

                            <hr className="border-dashed" />

                            {/* Coaching */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Near Coaching</label>
                                <select
                                    className="w-full p-3 rounded-xl border bg-background"
                                    value={coaching}
                                    onChange={(e) => setCoaching(e.target.value)}
                                >
                                    <option value="">Any Institute</option>
                                    {Object.values(COACHING_NAMES).map(name => (
                                        <option key={name} value={name}>{name}</option>
                                    ))}
                                </select>
                            </div>

                            <hr className="border-dashed" />

                            {/* Price */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Monthly Budget</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number" placeholder="Min"
                                        className="w-full p-3 rounded-xl border bg-background"
                                        value={minPrice} onChange={(e) => setMinPrice(e.target.value)}
                                    />
                                    <input
                                        type="number" placeholder="Max"
                                        className="w-full p-3 rounded-xl border bg-background"
                                        value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}
                                    />
                                </div>
                            </div>

                            <hr className="border-dashed" />

                            {/* Area */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Area</label>
                                <select
                                    className="w-full p-3 rounded-xl border bg-background"
                                    value={area}
                                    onChange={(e) => setArea(e.target.value)}
                                >
                                    <option value="">Any Area</option>
                                    {areas.map(a => <option key={a} value={a}>{a}</option>)}
                                </select>
                            </div>

                            {/* Type & Gender */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Property Type</label>
                                    <select
                                        className="w-full p-3 rounded-xl border bg-background"
                                        value={type}
                                        onChange={(e) => setType(e.target.value)}
                                    >
                                        <option value="">Any</option>
                                        <option>Hostel</option>
                                        <option>PG</option>
                                        <option>Flat</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold">Student Type</label>
                                    <select
                                        className="w-full p-3 rounded-xl border bg-background"
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value)}
                                    >
                                        <option value="">Any</option>
                                        <option>Boys</option>
                                        <option>Girls</option>
                                        <option>Co-ed</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 mt-6 border-t flex flex-col gap-3">
                            <button
                                onClick={applyFilters}
                                className="w-full bg-primary text-white py-3.5 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg active:scale-95"
                            >
                                Apply Filters
                            </button>
                            <button
                                onClick={clearFilters}
                                className="w-full text-destructive py-2 font-semibold hover:underline"
                            >
                                Reset All
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
