import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-16">
            <div className="max-w-2xl w-full text-center">
                {/* 404 Illustration */}
                <div className="mb-8">
                    <h1 className="text-[150px] md:text-[200px] font-extrabold text-primary/10 leading-none select-none">
                        404
                    </h1>
                    <div className="-mt-24 md:-mt-32">
                        <div className="inline-block p-6 bg-accent/50 rounded-full">
                            <svg className="w-24 h-24 md:w-32 md:h-32 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Message */}
                <div className="space-y-4 mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold">Oops! Room Not Found</h2>
                    <p className="text-lg text-muted-foreground max-w-md mx-auto">
                        The page you're looking for seems to have checked out. Let's help you find the right room!
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        href="/"
                        className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-primary/20"
                    >
                        <Home className="h-5 w-5" />
                        Go Home
                    </Link>
                    <Link
                        href="/search"
                        className="flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition-colors"
                    >
                        <Search className="h-5 w-5" />
                        Find Rooms
                    </Link>
                </div>

                {/* Quick Links */}
                <div className="mt-12 pt-8 border-t">
                    <p className="text-sm text-muted-foreground mb-4">Popular Pages:</p>
                    <div className="flex flex-wrap gap-4 justify-center text-sm">
                        <Link href="/about" className="text-primary hover:underline">About Us</Link>
                        <span className="text-muted-foreground">•</span>
                        <Link href="/contact" className="text-primary hover:underline">Contact</Link>
                        <span className="text-muted-foreground">•</span>
                        <Link href="/list-property" className="text-primary hover:underline">List Property</Link>
                    </div>
                </div>

                {/* Fun fact */}
                <div className="mt-8 p-4 bg-accent/30 rounded-xl">
                    <p className="text-sm text-muted-foreground">
                        💡 <strong>Did you know?</strong> KotaRooms has over 50+ verified properties near all major coaching institutes in Kota!
                    </p>
                </div>
            </div>
        </div>
    );
}
