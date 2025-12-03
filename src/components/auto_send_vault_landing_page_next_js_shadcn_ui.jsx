import React, { useState } from "react";

// AutoSend Vault — Landing Page (Next.js + shadcn/ui + Tailwind)
// Updated: professional color theme, layman-friendly language, subtle animations.
// Replace placeholder assets (logo.svg, demo.mp4) with your real files.

import { Mail, Clock, CheckCircle, Play } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Textarea,
  Badge,
} from "@/components/ui"; // adjust imports to your shadcn/ui setup

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: replace with real API call
    console.log({ name, email, message });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-sky-50 to-slate-50 text-slate-800">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.svg" alt="AutoSend Vault" className="w-12 h-12 rounded-md shadow-sm" />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">AutoSend Vault</h1>
            <p className="text-sm text-slate-600">Keep your audience — even when life gets busy.</p>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <a href="#features" className="text-sm text-slate-700 hover:text-slate-900 transition">Features</a>
          <a href="#demo" className="text-sm text-slate-700 hover:text-slate-900 transition">Demo</a>
          <a href="#pricing" className="text-sm text-slate-700 hover:text-slate-900 transition">Pricing</a>
          <a href="#faq" className="text-sm text-slate-700 hover:text-slate-900 transition">FAQ</a>
          <Button asChild>
            <a href="#cta" className="whitespace-nowrap bg-gradient-to-r from-cyan-600 to-sky-500 text-white px-4 py-2 rounded-md shadow">Start Free Trial</a>
          </Button>
        </nav>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <section className="space-y-6">
          <Badge className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1 rounded-full shadow-sm"> 
            <CheckCircle className="w-4 h-4 text-sky-600" />
            Beta — invite-only
          </Badge>

          <h2 className="text-4xl font-extrabold leading-tight text-slate-900 animate-[fadeIn_600ms_ease-in]">Never miss a newsletter — keep your streak and your reputation.</h2>

          <p className="text-lg text-slate-700">AutoSend Vault automatically sends a high-quality, timeless email when you miss a scheduled send. Less worry. More consistent audience growth.</p>

          <div className="flex flex-wrap gap-4 items-center">
            <a href="#cta" className="inline-flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-cyan-600 to-sky-500 text-white rounded-md font-semibold shadow hover:scale-[1.02] transform transition"> 
              <Mail className="w-5 h-5" /> Get started — free trial
            </a>

            <a href="#demo" className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-slate-900 transition">
              <Play className="w-4 h-4" /> Watch demo
            </a>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            <li className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition">
              <div className="p-2 bg-sky-50 rounded-md">
                <Clock className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Zero setup, real results</p>
                <p className="text-sm text-slate-600">Import existing posts or generate a few evergreen emails and you’re ready.</p>
              </div>
            </li>

            <li className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition">
              <div className="p-2 bg-sky-50 rounded-md">
                <CheckCircle className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Consistent sends, no stress</p>
                <p className="text-sm text-slate-600">When you miss a day, an evergreen email goes out — simple and reliable.</p>
              </div>
            </li>
          </ul>
        </section>

        {/* Signup + Demo card */}
        <Card className="shadow-lg border border-slate-100 transform hover:-translate-y-1 transition">
          <CardHeader>
            <CardTitle className="text-lg">Start your free trial</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm">Email</Label>
                <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
              </div>
              <div>
                <Label htmlFor="message" className="text-sm">Tell us about your newsletter (optional)</Label>
                <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What do you write about?" rows={4} />
              </div>

              <div className="flex items-center gap-3">
                <Button type="submit" className="bg-cyan-600 hover:bg-cyan-700">Start free trial</Button>
                <span className="text-sm text-slate-500">No credit card required</span>
              </div>

              {submitted && <p className="text-sm text-emerald-600">Thanks — we’ll email your invite link.</p>}
            </form>

            <div className="mt-6">
              <p className="text-sm text-slate-500">Or watch a short demo</p>
              <div id="demo" className="mt-3 bg-black/5 rounded-md overflow-hidden">
                <video controls src="/demo.mp4" className="w-full h-48 object-cover bg-black" poster="/demo-poster.png" aria-label="AutoSend Vault demo">
                  Your browser does not support video tag.
                </video>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* How it works */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-slate-900">How it works — in plain English</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-4 hover:shadow-md transition">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-2 bg-sky-50 rounded-md">
                <Mail className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <h4 className="font-semibold">Evergreen Bank</h4>
                <p className="text-sm text-slate-600">Save timeless emails you can safely send any day — lessons, stories, and frameworks.</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 hover:shadow-md transition">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-2 bg-sky-50 rounded-md">
                <Clock className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <h4 className="font-semibold">Smart Scheduler</h4>
                <p className="text-sm text-slate-600">Pick daily, weekly, or custom times in your timezone. If you don’t write, we send an evergreen.</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 hover:shadow-md transition">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 p-2 bg-sky-50 rounded-md">
                <CheckCircle className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <h4 className="font-semibold">LLM Assistant</h4>
                <p className="text-sm text-slate-600">Generate or rewrite evergreen emails on demand — start without a huge backlog.</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-slate-900">Pricing</h3>
        <p className="text-sm text-slate-600 mt-2">Simple, predictable plans for creators and teams.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 shadow-sm hover:shadow-md transition">
            <h4 className="text-lg font-semibold">Solo</h4>
            <p className="mt-2 text-3xl font-extrabold">$9<span className="text-sm font-medium">/mo</span></p>
            <ul className="mt-4 text-sm text-slate-600 space-y-2">
              <li>Unlimited schedules</li>
              <li>50 evergreen emails</li>
              <li>Email export & mock send</li>
            </ul>
            <div className="mt-6">
              <Button className="w-full">Start trial</Button>
            </div>
          </Card>

          <Card className="p-6 shadow-md border-2 border-sky-600 transform scale-100 hover:scale-[1.02] transition">
            <h4 className="text-lg font-semibold">Creator</h4>
            <p className="mt-2 text-3xl font-extrabold">$19<span className="text-sm font-medium">/mo</span></p>
            <ul className="mt-4 text-sm text-slate-600 space-y-2">
              <li>LLM generation credits</li>
              <li>200 evergreen emails</li>
              <li>Direct integration (Beehiiv / ConvertKit)</li>
            </ul>
            <div className="mt-6">
              <Button variant="secondary" className="w-full border-sky-600">Start trial</Button>
            </div>
          </Card>

          <Card className="p-6 shadow-sm hover:shadow-md transition">
            <h4 className="text-lg font-semibold">Agency</h4>
            <p className="mt-2 text-3xl font-extrabold">$99<span className="text-sm font-medium">/mo</span></p>
            <ul className="mt-4 text-sm text-slate-600 space-y-2">
              <li>Team seats & client management</li>
              <li>Priority support</li>
              <li>SAML & billing</li>
            </ul>
            <div className="mt-6">
              <Button className="w-full">Contact sales</Button>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-slate-900">Frequently asked questions</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-4 hover:shadow-md transition">
            <h4 className="font-semibold">What is an evergreen email?</h4>
            <p className="text-sm text-slate-600 mt-2">An evergreen email is timeless content that makes sense any day — for example, lessons, frameworks, or stories that don’t rely on news or dates.</p>
          </Card>

          <Card className="p-4 hover:shadow-md transition">
            <h4 className="font-semibold">How does LLM generation work?</h4>
            <p className="text-sm text-slate-600 mt-2">Generate drafts from prompts, import existing posts, or rewrite past content into email-ready copy. Generation is optional and editable.</p>
          </Card>

          <Card className="p-4 hover:shadow-md transition">
            <h4 className="font-semibold">Can it publish directly to my provider?</h4>
            <p className="text-sm text-slate-600 mt-2">Yes — integrations with Beehiiv and ConvertKit are available in Creator tier (API key required).</p>
          </Card>

          <Card className="p-4 hover:shadow-md transition">
            <h4 className="font-semibold">Is email sending mocked for tests?</h4>
            <p className="text-sm text-slate-600 mt-2">In staging, sends are mocked. Production supports SMTP and API integrations for real delivery.</p>
          </Card>
        </div>
      </section>

      <footer className="border-t py-8 mt-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">© {new Date().getFullYear()} AutoSend Vault — Built for consistent creators.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-slate-700 hover:underline">Privacy</a>
            <a href="#" className="text-sm text-slate-700 hover:underline">Terms</a>
          </div>
        </div>
      </footer>

      {/* Inline styles for small animations (fadeIn) */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-\[fadeIn_600ms_ease-in\] {
          animation: fadeIn 600ms ease-in both;
        }
      `}</style>
    </div>
  );
}
