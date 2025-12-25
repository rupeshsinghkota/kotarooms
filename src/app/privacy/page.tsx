import { Shield } from 'lucide-react';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="flex items-center gap-3 mb-8">
                    <Shield className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold">Privacy Policy</h1>
                </div>

                <p className="text-muted-foreground mb-8">Last Updated: December 25, 2024</p>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
                        <p>
                            KotaRooms ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
                        <h3 className="text-xl font-semibold mb-3">2.1 Personal Information</h3>
                        <p>We may collect personal information that you voluntarily provide to us when you:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Register on our platform</li>
                            <li>Submit a booking request or inquiry</li>
                            <li>List a property as an owner or agent</li>
                            <li>Contact us via email or phone</li>
                        </ul>
                        <p className="mt-3">This information may include: name, phone number, email address, property preferences, and property details.</p>

                        <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Automatically Collected Information</h3>
                        <p>We automatically collect certain information when you visit our website, including:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>IP address and browser type</li>
                            <li>Device information</li>
                            <li>Pages visited and time spent</li>
                            <li>Referring website addresses</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
                        <p>We use the information we collect to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Connect students with property owners</li>
                            <li>Process booking requests and inquiries</li>
                            <li>Verify property listings</li>
                            <li>Communicate with you about services</li>
                            <li>Improve our website and services</li>
                            <li>Prevent fraud and maintain security</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Information Sharing and Disclosure</h2>
                        <p>We may share your information with:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Property Owners/Agents:</strong> When you submit a booking request</li>
                            <li><strong>Students:</strong> When property owners respond to inquiries</li>
                            <li><strong>Service Providers:</strong> Third-party services that help us operate our platform</li>
                            <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
                        </ul>
                        <p className="mt-3">We do NOT sell your personal information to third parties.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Cookies and Tracking Technologies</h2>
                        <p>
                            We use cookies and similar tracking technologies to enhance your experience. Cookies help us remember your preferences and understand how you use our website. You can control cookies through your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Data Security</h2>
                        <p>
                            We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Your Rights</h2>
                        <p>You have the right to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Access your personal information</li>
                            <li>Correct inaccurate data</li>
                            <li>Request deletion of your data</li>
                            <li>Opt-out of marketing communications</li>
                            <li>Withdraw consent where applicable</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">8. Children's Privacy</h2>
                        <p>
                            Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from children.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">9. Changes to This Policy</h2>
                        <p>
                            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">10. Contact Us</h2>
                        <p>If you have questions about this Privacy Policy, please contact us:</p>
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
