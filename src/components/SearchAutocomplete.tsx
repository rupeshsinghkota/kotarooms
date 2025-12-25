'use client';

import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { areas } from '@/lib/data';
import { COACHING_NAMES } from '@/lib/api';

interface SearchAutocompleteProps {
    placeholder?: string;
    initialValue?: string;
    className?: string;
    onSearch?: () => void;
}

export default function SearchAutocomplete({
    placeholder = "Search area or coaching...",
    initialValue = "",
    className = "",
    onSearch
}: SearchAutocompleteProps) {
    const router = useRouter();
    const [query, setQuery] = useState(initialValue);
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Combine data sources
    const allSuggestions = [
        ...Object.values(COACHING_NAMES),
        ...areas
    ];

    useEffect(() => {
        if (query.trim().length > 0) {
            const filtered = allSuggestions
                .filter(item => item.toLowerCase().includes(query.toLowerCase()))
                .slice(0, 6); // Limit to 6 suggestions
            setSuggestions(filtered);
            setIsOpen(filtered.length > 0);
        } else {
            setSuggestions([]);
            setIsOpen(false);
        }
        setSelectedIndex(-1);
    }, [query]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
                inputRef.current && !inputRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (searchQuery: string) => {
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setIsOpen(false);
            onSearch?.();
        } else {
            router.push('/search');
            onSearch?.();
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
            handleSearch(suggestions[selectedIndex]);
        } else {
            handleSearch(query);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev =>
                prev < suggestions.length - 1 ? prev + 1 : prev
            );
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            handleSearch(suggestions[selectedIndex]);
        } else if (e.key === 'Escape') {
            setIsOpen(false);
        }
    };

    return (
        <div className={`relative ${className}`}>
            <form onSubmit={handleSubmit} className="relative">
                <div className="relative flex items-center bg-card rounded-full shadow-2xl p-2 pl-6 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                    <Search className="h-6 w-6 text-muted-foreground mr-4" />
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder={placeholder}
                        className="flex-1 bg-transparent border-none outline-none text-lg text-foreground placeholder-muted-foreground py-3"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onFocus={() => query.trim() && suggestions.length > 0 && setIsOpen(true)}
                    />
                    <button
                        type="submit"
                        className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-md transform hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] active:scale-95"
                    >
                        Search
                    </button>
                </div>
            </form>

            {/* Suggestions Dropdown */}
            {isOpen && suggestions.length > 0 && (
                <div
                    ref={dropdownRef}
                    className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-[100] animate-in fade-in slide-in-from-top-2"
                >
                    {suggestions.map((item, index) => {
                        const isCoaching = Object.values(COACHING_NAMES).includes(item);
                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() => {
                                    setQuery(item);
                                    handleSearch(item);
                                }}
                                className={`w-full text-left px-6 py-3 hover:bg-accent transition-colors flex items-center gap-3 ${selectedIndex === index ? 'bg-accent' : ''
                                    }`}
                                onMouseEnter={() => setSelectedIndex(index)}
                            >
                                <div className={`w-2 h-2 rounded-full ${isCoaching ? 'bg-blue-500' : 'bg-green-500'}`} />
                                <span className="font-medium">{item}</span>
                                <span className="ml-auto text-xs text-muted-foreground">
                                    {isCoaching ? 'Coaching' : 'Area'}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
