import { FileText } from 'lucide-react';

export default function TermsPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center gap-3 mb-8">
                    <FileText className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold">Terms of Service</h1>
                </div>

                <p className="text-muted-foreground mb-8">Last Updated: December 25, 2024</p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
                        <p>
                            By accessing or using KotaRooms ("Platform," "Service," "we," "us," or "our"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
                        <p>
                            KotaRooms is a platform that connects students seeking accommodation in Kota with property owners and agents. We provide a marketplace for listing and discovering student housing options including hostels, PGs, and flats.
                        </p>
                        <p className="mt-3">
                            <strong>Important:</strong> KotaRooms is a listing platform only. We do not own, manage, or rent any properties. All rental agreements and transactions are directly between students and property owners.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. User Responsibilities</h2>
                        <h3 className="text-xl font-semibold mb-3">3.1 Students</h3>
                        <p>As a student user, you agree to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Provide accurate information in all communications</li>
                            <li>Verify property details independently before making any commitments</li>
                            <li>Respect property owners' time and policies</li>
                            <li>Not misuse the platform for fraudulent purposes</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Property Owners/Agents</h3>
                        <p>As a property owner or agent, you agree to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Provide accurate and truthful property information</li>
                            <li>Upload genuine photos of your property</li>
                            <li>Maintain legal ownership or agency rights</li>
                            <li>Comply with all applicable housing laws and regulations</li>
                            <li>Not discriminate against potential tenants</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Platform Usage Rules</h2>
                        <p>You agree NOT to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Post false, misleading, or fraudulent content</li>
                            <li>Harass, abuse, or harm other users</li>
                            <li>Violate any applicable laws or regulations</li>
                            <li>Scrape or copy content from the platform without permission</li>
                            <li>Attempt to bypass security measures</li>
                            <li>Use the platform for any commercial purpose other than property listing</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Verification and Listings</h2>
                        <p>
                            While we strive to verify property listings, KotaRooms does not guarantee the accuracy, completeness, or legality of any listing. Users are responsible for conducting their own due diligence before entering into any rental agreements.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. No Brokerage, No Commission</h2>
                        <p>
                            KotaRooms operates on a zero-brokerage model. We do not charge students any fees for using our platform to find accommodation. Property owners may be charged listing fees as communicated separately.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Liability Disclaimer</h2>
                        <p>
                            KotaRooms is NOT responsible for:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Disputes between students and property owners</li>
                            <li>Property conditions, safety, or legal compliance</li>
                            <li>Financial transactions between users</li>
                            <li>Loss or damage to personal property</li>
                            <li>Actions or omissions of property owners or students</li>
                        </ul>
                        <p className="mt-3">
                            THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">8. Intellectual Property</h2>
                        <p>
                            All content on KotaRooms, including logos, text, graphics, and software, is owned by KotaRooms or its licensors and is protected by copyright and trademark laws.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">9. Account Termination</h2>
                        <p>
                            We reserve the right to suspend or terminate your account at any time for violation of these terms or for any reason we deem necessary to protect the platform and its users.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">10. Governing Law</h2>
                        <p>
                            These Terms of Service are governed by the laws of India. Any disputes arising from these terms will be subject to the exclusive jurisdiction of courts in Kota, Rajasthan.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">11. Changes to Terms</h2>
                        <p>
                            We may modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the modified terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">12. Contact Information</h2>
                        <p>For questions about these Terms of Service:</p>
                        <ul className="list-none space-y-2 mt-3">
                            <li><strong>Phone:</strong> +91 80004 21913</li>
                            <li><strong>Email:</strong> support@kotarooms.in</li>
                            <li><strong>Address:</strong> Kota, Rajasthan, India</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
}
