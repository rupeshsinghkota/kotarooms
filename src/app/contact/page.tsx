'use client';

import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Thank you! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <div className="min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="flex items-center gap-3 mb-8">
                    <MessageSquare className="h-8 w-8 text-primary" />
                    <h1 className="text-4xl font-bold">Contact Us</h1>
                </div>

                <p className="text-muted-foreground mb-12">
                    Have questions or need assistance? We're here to help! Reach out to us through any of the methods below.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Information */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>

                        <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-start gap-4">
                                <Phone className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold mb-1">Phone & WhatsApp</h3>
                                    <a href="tel:+918000421913" className="text-primary hover:underline">
                                        +91 80004 21913
                                    </a>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        Available Mon-Sat: 9 AM - 8 PM
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-start gap-4">
                                <Mail className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold mb-1">Email</h3>
                                    <a href="mailto:support@kotarooms.in" className="text-primary hover:underline">
                                        support@kotarooms.in
                                    </a>
                                    <p className="text-sm text-muted-foreground mt-2">
                                        We typically respond within 24 hours
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="border rounded-xl p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-start gap-4">
                                <MapPin className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold mb-1">Address</h3>
                                    <p className="text-muted-foreground">
                                        Kota, Rajasthan<br />
                                        India - 324001
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-accent/30 rounded-xl p-6">
                            <h3 className="font-semibold mb-3">Quick Help</h3>
                            <ul className="space-y-2 text-sm">
                                <li>• For property listing inquiries: Call us directly</li>
                                <li>• For booking assistance: WhatsApp preferred</li>
                                <li>• For technical issues: Email us with details</li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="border rounded-2xl p-8 bg-card">
                        <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium mb-2">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full p-3 rounded-lg border bg-background"
                                    placeholder="Your full name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full p-3 rounded-lg border bg-background"
                                    placeholder="your.email@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Phone (Optional)</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full p-3 rounded-lg border bg-background"
                                    placeholder="+91 XXXXX XXXXX"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Message</label>
                                <textarea
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full p-3 rounded-lg border bg-background h-32"
                                    placeholder="How can we help you?"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                            >
                                Send Message
                            </button>
                            {status && (
                                <p className="text-center text-green-600 text-sm font-medium">{status}</p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
