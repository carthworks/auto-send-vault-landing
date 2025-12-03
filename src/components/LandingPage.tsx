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
    Check,
    X,
    Quote,
    Star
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
    const [showVideoModal, setShowVideoModal] = useState(false);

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
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-orange-100 selection:text-orange-900">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-1.5 rounded-lg shadow-lg shadow-orange-200">
                            <Mail className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">AutoSend Vault</span>
                    </div>

                    <nav className="hidden md:flex items-center gap-8">
                        <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition">The Problem</a>
                        <a href="#features" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition">Features</a>
                        <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition">How It Works</a>
                        <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition">Pricing</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <a href="/login" className="text-sm font-medium text-slate-600 hover:text-orange-600 hidden sm:block">Log in</a>
                        <Button asChild className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-200">
                            <a href="#cta">Start Free Trial</a>
                        </Button>
                    </div>
                </div>
            </header>

            {/* Hero - Two Column Layout */}
            <section className="relative pt-20 pb-24 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-cyan-50">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                <div className="absolute left-0 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-orange-400 opacity-10 blur-[120px]"></div>
                <div className="absolute right-0 top-20 -z-10 h-[350px] w-[350px] rounded-full bg-cyan-400 opacity-10 blur-[120px]"></div>

                {/* Animated Flying Mails */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
                    {[...Array(15)].map((_, i) => {
                        const sizes = ['w-3 h-3', 'w-4 h-4', 'w-5 h-5', 'w-6 h-6', 'w-7 h-7', 'w-8 h-8', 'w-10 h-10'];
                        const colors = ['#f97316', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6'];
                        const opacities = [0.1, 0.15, 0.2, 0.25, 0.3];

                        return (
                            <div
                                key={i}
                                className="absolute animate-float-mail"
                                style={{
                                    left: `${(i * 7) % 100}%`,
                                    animationDelay: `${i * 1.2}s`,
                                    animationDuration: `${12 + (i % 8) * 2}s`,
                                }}
                            >
                                <Mail
                                    className={sizes[i % sizes.length]}
                                    style={{
                                        opacity: opacities[i % opacities.length],
                                        color: colors[i % colors.length],
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Content */}
                        <div className="space-y-8">
                            <Badge variant="secondary" className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 border-orange-200">
                                <Zap className="w-4 h-4" />
                                Never break your newsletter streak again
                            </Badge>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                                Your backup plan for{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-cyan-600">
                                    consistent publishing
                                </span>
                            </h1>

                            <p className="text-xl text-slate-600 leading-relaxed">
                                A multi-user SaaS app that automatically sends "evergreen" emails when you fail to write a fresh one. Your schedule never breaks, and your subscribers never notice.
                            </p>

                            <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
                                <Button size="lg" className="h-14 px-8 text-base bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-xl shadow-orange-200/50 transition-all hover:scale-105">
                                    <ArrowRight className="w-5 h-5 mr-2" />
                                    Start your backup plan
                                </Button>
                                <Button size="lg" variant="outline" onClick={() => setShowVideoModal(true)} className="h-14 px-8 text-base border-slate-300 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300">
                                    <Play className="w-4 h-4 mr-2 fill-current" /> Watch demo
                                </Button>
                            </div>

                            {/* Trust indicators */}
                            <div className="flex items-center gap-6 pt-4 text-sm text-slate-600">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                    <span>No credit card</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                    <span>Free templates</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-600" />
                                    <span>Setup in 5 min</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Visual Card */}
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl"></div>
                            <Card className="relative border-none shadow-2xl bg-white/80 backdrop-blur">
                                <CardHeader className="pb-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                                            <Mail className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">Quick Start</CardTitle>
                                            <CardDescription className="text-xs">See how it works</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm">1</div>
                                            <span className="text-sm font-medium text-slate-700">Write evergreen emails</span>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200">
                                            <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold text-sm">2</div>
                                            <span className="text-sm font-medium text-slate-700">Set your schedule</span>
                                        </div>
                                        <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200">
                                            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm">3</div>
                                            <span className="text-sm font-medium text-slate-700">We handle the rest</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t">
                                        <p className="text-xs text-center text-slate-500 mb-3">Join the waitlist</p>
                                        <div className="flex gap-2">
                                            <Input
                                                placeholder="your@email.com"
                                                className="text-sm h-10 border-slate-200 focus:border-orange-400"
                                            />
                                            <Button className="h-10 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white whitespace-nowrap">
                                                Get Access
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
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
                            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-cyan-500 rounded-2xl opacity-20 blur-2xl"></div>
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
                                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                                    <Shield className="w-6 h-6 text-orange-600" />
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
                                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                                    <Users className="w-6 h-6 text-cyan-600" />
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
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                    <Calendar className="w-6 h-6 text-blue-600" />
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
                                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                                    <BarChart3 className="w-6 h-6 text-amber-600" />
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
                        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-orange-100 hidden md:block -translate-x-1/2"></div>

                        <div className="space-y-12 relative">
                            {/* Step 1 */}
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1 text-right hidden md:block">
                                    <h3 className="text-xl font-bold text-slate-900">Setup Account</h3>
                                    <p className="text-slate-600">Create subscriber groups & import your lists.</p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center font-bold z-10 shrink-0 shadow-lg shadow-orange-200">1</div>
                                <div className="flex-1 md:hidden text-center">
                                    <h3 className="text-xl font-bold text-slate-900">Setup Account</h3>
                                    <p className="text-slate-600">Create subscriber groups & import your lists.</p>
                                </div>
                                <div className="flex-1 hidden md:block"></div>
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-1 hidden md:block"></div>
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 text-white flex items-center justify-center font-bold z-10 shrink-0 shadow-lg shadow-cyan-200">2</div>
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
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center font-bold z-10 shrink-0 shadow-lg shadow-orange-200">3</div>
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

                                <Card className="flex-1 border-orange-200 bg-orange-50/50">
                                    <CardContent className="p-6 text-center">
                                        <Badge variant="secondary" className="bg-orange-600 text-white mb-4">NO</Badge>
                                        <h4 className="font-bold text-slate-900">We send an evergreen email</h4>
                                        <p className="text-sm text-slate-600 mt-2">Picked randomly from your "Ready" bank.</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use Cases / Social Proof */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Who uses AutoSend Vault?</h2>
                        <p className="text-lg text-slate-600">Creators who value consistency over perfection</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Use Case 1 */}
                        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                                        S
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Sarah K.</h4>
                                        <p className="text-sm text-slate-500">Newsletter Creator</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                                    ))}
                                </div>
                                <Quote className="w-8 h-8 text-orange-200 mb-3" />
                                <p className="text-slate-700 leading-relaxed">
                                    "I travel for work constantly. AutoSend Vault keeps my weekly newsletter running even when I'm on a plane. My subscribers have no idea!"
                                </p>
                            </CardContent>
                        </Card>

                        {/* Use Case 2 */}
                        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center text-white font-bold text-lg">
                                        M
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Mike T.</h4>
                                        <p className="text-sm text-slate-500">SaaS Founder</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                                    ))}
                                </div>
                                <Quote className="w-8 h-8 text-cyan-200 mb-3" />
                                <p className="text-slate-700 leading-relaxed">
                                    "Some weeks I'm slammed with product launches. Having a bank of evergreen content means my audience still gets value. Game changer."
                                </p>
                            </CardContent>
                        </Card>

                        {/* Use Case 3 */}
                        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
                            <CardContent className="p-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                                        L
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Lisa R.</h4>
                                        <p className="text-sm text-slate-500">Content Strategist</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                                    ))}
                                </div>
                                <Quote className="w-8 h-8 text-emerald-200 mb-3" />
                                <p className="text-slate-700 leading-relaxed">
                                    "I manage 5 client newsletters. AutoSend Vault is my safety net. I write ahead when inspired, and it handles the rest automatically."
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
                        <p className="text-lg text-slate-600">Choose the plan that fits your publishing schedule</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Starter Plan */}
                        <Card className="border-2 border-slate-200 hover:border-orange-300 transition-all hover:shadow-xl">
                            <CardHeader className="text-center pb-8">
                                <CardTitle className="text-2xl mb-2">Starter</CardTitle>
                                <div className="mt-4">
                                    <span className="text-5xl font-bold text-slate-900">$9</span>
                                    <span className="text-slate-500">/month</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-2">Perfect for solo creators</p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">50 evergreen emails</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">1 subscriber group</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Basic analytics</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Email support</span>
                                    </li>
                                </ul>
                                <Button className="w-full mt-6 bg-slate-700 hover:bg-slate-800">
                                    Start Free Trial
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Pro Plan - Highlighted */}
                        <Card className="border-2 border-orange-500 relative hover:shadow-2xl transition-all scale-105">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-1">
                                    Most Popular
                                </Badge>
                            </div>
                            <CardHeader className="text-center pb-8 pt-8">
                                <CardTitle className="text-2xl mb-2">Pro</CardTitle>
                                <div className="mt-4">
                                    <span className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-cyan-600 bg-clip-text text-transparent">$29</span>
                                    <span className="text-slate-500">/month</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-2">For serious publishers</p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700"><strong>Unlimited</strong> evergreen emails</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700"><strong>Unlimited</strong> subscriber groups</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Advanced analytics & heatmap</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Priority support</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">API access</span>
                                    </li>
                                </ul>
                                <Button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg shadow-orange-200">
                                    Start Free Trial
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Agency Plan */}
                        <Card className="border-2 border-slate-200 hover:border-cyan-300 transition-all hover:shadow-xl">
                            <CardHeader className="text-center pb-8">
                                <CardTitle className="text-2xl mb-2">Agency</CardTitle>
                                <div className="mt-4">
                                    <span className="text-5xl font-bold text-slate-900">$99</span>
                                    <span className="text-slate-500">/month</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-2">For teams & agencies</p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Everything in Pro</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">5 team seats</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Client management</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">White-label options</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-700">Dedicated support</span>
                                    </li>
                                </ul>
                                <Button className="w-full mt-6 bg-cyan-600 hover:bg-cyan-700">
                                    Contact Sales
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    <p className="text-center text-slate-500 mt-12">
                        All plans include a <strong className="text-slate-700">14-day free trial</strong>. No credit card required.
                    </p>
                </div>
            </section>

            {/* Video Modal */}
            {showVideoModal && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setShowVideoModal(false)}
                >
                    <div
                        className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowVideoModal(false)}
                            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center transition-all hover:scale-110"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>

                        <div className="aspect-video bg-slate-800 flex items-center justify-center">
                            {/* Replace with actual video embed */}
                            <div className="text-center p-12">
                                <Play className="w-20 h-20 text-orange-500 mx-auto mb-6" />
                                <h3 className="text-2xl font-bold text-white mb-3">Demo Video</h3>
                                <p className="text-slate-400 mb-6">See how AutoSend Vault works in 2 minutes</p>
                                {/* Embed YouTube or Vimeo video here */}
                                <iframe
                                    className="w-full aspect-video rounded-lg"
                                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                                    title="AutoSend Vault Demo"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CTA / Contact */}
            <section id="cta" className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Start your backup plan today</h2>
                        <p className="text-orange-200 text-lg">Join the waitlist and get 5 free evergreen templates.</p>
                    </div>

                    <Card className="bg-white/10 border-white/10 backdrop-blur-sm max-w-md mx-auto">
                        <CardContent className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <Label htmlFor="name" className="text-orange-100">Name</Label>
                                    <Input
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your name"
                                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-orange-400"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="email" className="text-orange-100">Email</Label>
                                    <Input
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@company.com"
                                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-orange-400"
                                    />
                                </div>
                                <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold h-11">
                                    {submitted ? "You're on the list!" : "Get Early Access"}
                                </Button>
                                <p className="text-xs text-center text-orange-300">No credit card required. Unsubscribe anytime.</p>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <footer className="bg-slate-950 py-12 text-slate-400 text-sm">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-1.5 rounded-lg">
                            <Mail className="w-4 h-4 text-orange-400" />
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
