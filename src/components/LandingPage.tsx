'use client'

import React, { useState } from "react";
import {
    Mail,
    Clock,
    CheckCircle,
    Play,
    Shield,
    Users,
    Database,
    Calendar,
    BarChart3,
    Zap,
    ArrowRight,
    XCircle,
    Check
} from "lucide-react";
import {
    Button,
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
    Input,
    Label,
    Textarea,
    Badge,
} from "@/src/components/ui";

export default function LandingPage() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message }),
            });

            if (response.ok) {
                setSubmitted(true);
                setName('');
                setEmail('');
                setMessage('');
                setTimeout(() => setSubmitted(false), 4000);
            }
        } catch (error) {
            console.error('Form submission error:', error);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-600 p-1.5 rounded-lg">
                            <Mail className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">AutoSend Vault</span>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">The Problem</a>
                        <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">Features</a>
                        <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">How It Works</a>
                        <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition">Pricing</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <a href="/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600 hidden sm:block">Log in</a>
                        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200">
                            <a href="#cta">Start Free Trial</a>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-400 opacity-20 blur-[100px]"></div>

                <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                    <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium bg-indigo-50 text-indigo-700 border-indigo-100">
                        🔥 Never break your newsletter streak again
                    </Badge>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
                        Your backup plan for <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">consistent publishing</span>
                    </h1>

                    <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                        A multi-user SaaS app that automatically sends "evergreen" emails when you fail to write a fresh one. Your schedule never breaks, and your subscribers never notice.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" className="h-12 px-8 text-base bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200/50 transition-all hover:scale-105">
                            Start your backup plan
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-base border-slate-200 hover:bg-slate-50 hover:text-indigo-600">
                            <Play className="w-4 h-4 mr-2 fill-current" /> Watch how it works
                        </Button>
                    </div>
                </div>
            </section>

            {/* The Problem & Solution */}
            <section id="problem" className="py-24 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-sm font-medium">
                                <XCircle className="w-4 h-4" /> The Problem
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">The guilt is real. Inconsistency kills your newsletter.</h2>
                            <p className="text-lg text-slate-600">
                                You want to send consistently. But life happens: you're busy, traveling, or just tired. Result? You break your streak. Your subscribers forget about you. Your momentum dies.
                            </p>

                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <h3 className="font-semibold text-slate-900 mb-4">The Solution: AutoSend Vault</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 bg-green-100 p-1 rounded-full">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="text-slate-700">You write a bank of "evergreen" emails ahead of time.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 bg-green-100 p-1 rounded-full">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="text-slate-700">If you write a fresh email → It sends that (as usual).</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="mt-1 bg-green-100 p-1 rounded-full">
                                            <Check className="w-3 h-3 text-green-600" />
                                        </div>
                                        <span className="text-slate-700">If you <span className="font-semibold text-red-500">DON'T</span> write one → We automatically send one from your bank.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur-2xl"></div>
                            <Card className="relative border-slate-200 shadow-2xl">
                                <CardHeader>
                                    <CardTitle>What is "Evergreen"?</CardTitle>
                                    <CardDescription>Brutally simple: An email that is always relevant.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between text-sm font-medium text-slate-500 uppercase tracking-wider">
                                            <span>❌ Not Evergreen (Expires fast)</span>
                                        </div>
                                        <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm border border-red-100">
                                            "Hey, here's my Black Friday offer."
                                        </div>
                                        <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm border border-red-100">
                                            "This week's news roundup..."
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between text-sm font-medium text-slate-500 uppercase tracking-wider">
                                            <span>✅ Evergreen (Works forever)</span>
                                        </div>
                                        <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm border border-green-100">
                                            "5 lessons I learned about productivity."
                                        </div>
                                        <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm border border-green-100">
                                            "Why most startups fail (and how to avoid it)."
                                        </div>
                                        <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm border border-green-100">
                                            "My top 3 marketing frameworks."
                                        </div>
                                    </div>
                                    <p className="text-center text-sm text-slate-500 italic pt-2">You write these once. They save your ass forever.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to stay consistent</h2>
                        <p className="text-lg text-slate-600">Powerful features designed to keep your newsletter running on autopilot when you need it most.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                                    <Shield className="w-6 h-6 text-indigo-600" />
                                </div>
                                <CardTitle>Multi-User Auth</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Secure email/password signup with bcrypt hashing and JWT-based sessions. Each user's data is completely isolated and private.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Feature 2 */}
                        <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                    <Users className="w-6 h-6 text-blue-600" />
                                </div>
                                <CardTitle>Subscriber Groups</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Create unlimited groups, bulk import via CSV, and auto-detect formats. Target specific groups for different email campaigns.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Feature 3 */}
                        <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                                    <Database className="w-6 h-6 text-emerald-600" />
                                </div>
                                <CardTitle>Evergreen Bank</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Full CRUD with a rich text editor. Organize by tags, manage status (Draft/Ready/Used), and preview in HTML or plain text.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Feature 4 */}
                        <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
                                    <Calendar className="w-6 h-6 text-violet-600" />
                                </div>
                                <CardTitle>Fresh Scheduling</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Schedule fresh emails for specific dates. The system intelligently checks for fresh content before falling back to evergreen.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Feature 5 */}
                        <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                                    <Zap className="w-6 h-6 text-orange-600" />
                                </div>
                                <CardTitle>Auto-Send Engine</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Smart logic: If no fresh email exists, it picks a random "Ready" evergreen email, marks it "Used", and sends it. Zero duplicates.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Feature 6 */}
                        <Card className="border-none shadow-md hover:shadow-xl transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                                    <BarChart3 className="w-6 h-6 text-pink-600" />
                                </div>
                                <CardTitle>Analytics Dashboard</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Track your streak, total sends, and view a 90-day heatmap. See exactly when you sent fresh vs. evergreen content.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* How It Works Flow */}
            <section id="how-it-works" className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How it works</h2>
                        <p className="text-lg text-slate-600 mt-4">Set it up once. It runs forever.</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-indigo-100 hidden md:block -translate-x-1/2"></div>

                        <div className="space-y-12 relative">
                            {/* Step 1 */}
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1 text-right hidden md:block">
                                    <h3 className="text-xl font-bold text-slate-900">Setup Account</h3>
                                    <p className="text-slate-600">Create subscriber groups & import your lists.</p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold z-10 shrink-0">1</div>
                                <div className="flex-1 md:hidden text-center">
                                    <h3 className="text-xl font-bold text-slate-900">Setup Account</h3>
                                    <p className="text-slate-600">Create subscriber groups & import your lists.</p>
                                </div>
                                <div className="flex-1 hidden md:block"></div>
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1 hidden md:block"></div>
                                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold z-10 shrink-0">2</div>
                                <div className="flex-1 md:text-left text-center">
                                    <h3 className="text-xl font-bold text-slate-900">Build Bank</h3>
                                    <p className="text-slate-600">Write evergreen emails & set your schedule.</p>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1 text-right hidden md:block">
                                    <h3 className="text-xl font-bold text-slate-900">The Check</h3>
                                    <p className="text-slate-600">At your scheduled time, we check: "Did you write a fresh email?"</p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold z-10 shrink-0">3</div>
                                <div className="flex-1 md:hidden text-center">
                                    <h3 className="text-xl font-bold text-slate-900">The Check</h3>
                                    <p className="text-slate-600">At your scheduled time, we check: "Did you write a fresh email?"</p>
                                </div>
                                <div className="flex-1 hidden md:block"></div>
                            </div>

                            {/* Step 4 (Split) */}
                            <div className="flex flex-col md:flex-row items-start gap-4 justify-center pt-8">
                                <Card className="flex-1 border-green-200 bg-green-50/50">
                                    <CardContent className="p-6 text-center">
                                        <Badge className="bg-green-600 mb-4">YES</Badge>
                                        <h4 className="font-bold text-slate-900">We send your fresh email</h4>
                                        <p className="text-sm text-slate-600 mt-2">Your new content goes out as planned.</p>
                                    </CardContent>
                                </Card>

                                <div className="hidden md:flex items-center justify-center h-full pt-12">
                                    <span className="text-slate-400 font-bold">OR</span>
                                </div>

                                <Card className="flex-1 border-indigo-200 bg-indigo-50/50">
                                    <CardContent className="p-6 text-center">
                                        <Badge variant="secondary" className="bg-indigo-600 text-white mb-4">NO</Badge>
                                        <h4 className="font-bold text-slate-900">We send an evergreen email</h4>
                                        <p className="text-sm text-slate-600 mt-2">Picked randomly from your "Ready" bank.</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA / Contact */}
            <section id="cta" className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Start your backup plan today</h2>
                        <p className="text-indigo-200 text-lg">Join the waitlist and get 5 free evergreen templates.</p>
                    </div>

                    <Card className="bg-white/10 border-white/10 backdrop-blur-sm max-w-md mx-auto">
                        <CardContent className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <Label htmlFor="name" className="text-indigo-100">Name</Label>
                                    <Input
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your name"
                                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-indigo-400"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email" className="text-indigo-100">Email</Label>
                                    <Input
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@company.com"
                                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-indigo-400"
                                    />
                                </div>
                                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold h-11">
                                    {submitted ? "You're on the list!" : "Get Early Access"}
                                </Button>
                                <p className="text-xs text-center text-indigo-300">No credit card required. Unsubscribe anytime.</p>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <footer className="bg-slate-950 py-12 text-slate-400 text-sm">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-900/50 p-1.5 rounded-lg">
                            <Mail className="w-4 h-4 text-indigo-400" />
                        </div>
                        <span className="font-semibold text-slate-200">AutoSend Vault</span>
                    </div>
                    <p>© {new Date().getFullYear()} AutoSend Vault. Built for consistent creators.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition">Privacy</a>
                        <a href="#" className="hover:text-white transition">Terms</a>
                        <a href="#" className="hover:text-white transition">Twitter</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
