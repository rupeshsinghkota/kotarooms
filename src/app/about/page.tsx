import { Building2, Target, Shield, Users } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center gap-3 mb-8">
                    <Building2 className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold">About KotaRooms</h1>
                </div>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
                        <p className="text-lg">
                            KotaRooms is India's fastest-growing student accommodation platform, dedicated to making the journey of finding safe, verified, and affordable housing in Kota hassle-free for students and their families.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Why KotaRooms?</h2>
                        <p>
                            Every year, thousands of students move to Kota to prepare for competitive exams like JEE and NEET. Finding the right accommodation near coaching institutes like Allen, Resonance, and Motion can be overwhelming, time-consuming, and often involves dealing with brokers who charge hefty fees.
                        </p>
                        <p className="mt-3">
                            We created KotaRooms to solve this problem. Our platform connects students directly with verified property owners, eliminating brokerage fees and providing transparent, trustworthy listings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">What We Offer</h2>
                        <div className="grid md:grid-cols-2 gap-6 mt-6">
                            <div className="border rounded-xl p-6">
                                <Target className="h-8 w-8 text-primary mb-3" />
                                <h3 className="text-xl font-semibold mb-2">Zero Brokerage</h3>
                                <p className="text-muted-foreground">
                                    No commissions, no hidden fees. Connect directly with property owners and save money.
                                </p>
                            </div>
                            <div className="border rounded-xl p-6">
                                <Shield className="h-8 w-8 text-primary mb-3" />
                                <h3 className="text-xl font-semibold mb-2">100% Verified Listings</h3>
                                <p className="text-muted-foreground">
                                    Every property is verified by our team to ensure safety and authenticity.
                                </p>
                            </div>
                            <div className="border rounded-xl p-6">
                                <Building2 className="h-8 w-8 text-primary mb-3" />
                                <h3 className="text-xl font-semibold mb-2">Location-Based Search</h3>
                                <p className="text-muted-foreground">
                                    Find hostels and PGs near your coaching institute with accurate distance information.
                                </p>
                            </div>
                            <div className="border rounded-xl p-6">
                                <Users className="h-8 w-8 text-primary mb-3" />
                                <h3 className="text-xl font-semibold mb-2">Trusted by Thousands</h3>
                                <p className="text-muted-foreground">
                                    Join the growing community of students who found their perfect room through KotaRooms.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Our Commitment</h2>
                        <p>
                            At KotaRooms, we understand that finding the right accommodation is crucial for a student's success. We're committed to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>Providing accurate, up-to-date property information</li>
                            <li>Maintaining a safe and secure platform</li>
                            <li>Offering responsive customer support</li>
                            <li>Continuously improving our services based on user feedback</li>
                            <li>Supporting both students and property owners fairly</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
                        <div className="space-y-4 mt-4">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</div>
                                <div>
                                    <h3 className="font-semibold">Search</h3>
                                    <p className="text-muted-foreground">Browse verified listings near your coaching institute or preferred area.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</div>
                                <div>
                                    <h3 className="font-semibold">Connect</h3>
                                    <p className="text-muted-foreground">Contact property owners directly via call or WhatsApp.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">3</div>
                                <div>
                                    <h3 className="font-semibold">Visit & Decide</h3>
                                    <p className="text-muted-foreground">Schedule a visit, inspect the property, and make an informed decision.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-accent/30 rounded-2xl p-8 text-center">
                        <h2 className="text-2xl font-semibold mb-4">Join KotaRooms Today</h2>
                        <p className="mb-6">
                            Whether you're a student searching for your ideal accommodation or a property owner looking to list your property, we're here to help.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <a href="/search" className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-colors">
                                Find Rooms
                            </a>
                            <a href="/list-property" className="px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition-colors">
                                List Your Property
                            </a>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                        <p>Have questions? We'd love to hear from you!</p>
                        <ul className="list-none space-y-2 mt-3">
                            <li><strong>Phone:</strong> +91 80004 21913</li>
                            <li><strong>WhatsApp:</strong> +91 80004 21913</li>
                            <li><strong>Email:</strong> support@kotarooms.in</li>
                            <li><strong>Location:</strong> Kota, Rajasthan, India</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}
