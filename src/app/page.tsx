"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Bot, GitBranch, Shield, Zap, Code, CheckCircle, Activity } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    title: "AI PR Summaries",
    description: "Get concise, human-readable summaries of what changed, reducing review time by 50%.",
    icon: <Bot className="w-6 h-6 text-primary" />,
  },
  {
    title: "Bug Detection",
    description: "Catch null pointers, infinite loops, and logic errors before they reach production.",
    icon: <Activity className="w-6 h-6 text-primary" />,
  },
  {
    title: "Security Checks",
    description: "Identify hardcoded secrets, SQL injection risks, and insecure API usage automatically.",
    icon: <Shield className="w-6 h-6 text-primary" />,
  },
  {
    title: "Refactoring Advice",
    description: "Receive actionable suggestions to improve code modularity and readability.",
    icon: <Code className="w-6 h-6 text-primary" />,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight">PRSense AI</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How it Works</Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary opacity-20 blur-[100px]"></div>
          
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" className="mb-6 py-1.5 px-4 text-sm bg-secondary/50 backdrop-blur-md border border-white/10">
                <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                Now powered by GPT-4o and Gemini 1.5 Pro
              </Badge>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-transparent">
                Ship Better Pull Requests <br className="hidden md:block" /> with AI
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Automated PR summaries, bug detection, security checks, and actionable review comments directly inside GitHub.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/sign-up">
                  <Button size="lg" className="h-12 px-8 text-base shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all">
                    Get Started <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-md">
                  <GitBranch className="mr-2 w-4 h-4" />
                  Install GitHub App
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-secondary/30 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Your AI Code Review Teammate</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                PRSense AI acts as a senior engineer reviewing every line of code, ensuring high quality and catching bugs early.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="p-6 h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Start for free, upgrade when your team needs more power.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="p-8 border-border/50 bg-card/50 backdrop-blur flex flex-col">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <p className="text-muted-foreground mb-6">Perfect for solo developers.</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> 20 PR reviews/month</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> 1 repository</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Standard AI models</li>
                </ul>
                <Button variant="outline" className="w-full">Get Started</Button>
              </Card>

              <Card className="p-8 border-primary relative bg-card/80 backdrop-blur flex flex-col transform md:-translate-y-4 shadow-2xl shadow-primary/10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground hover:bg-primary">Most Popular</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <p className="text-muted-foreground mb-6">For professional developers.</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$19</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Unlimited PR reviews</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Unlimited repositories</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Advanced models (GPT-4o)</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Priority support</li>
                </ul>
                <Button className="w-full">Upgrade to Pro</Button>
              </Card>

              <Card className="p-8 border-border/50 bg-card/50 backdrop-blur flex flex-col">
                <h3 className="text-2xl font-bold mb-2">Team</h3>
                <p className="text-muted-foreground mb-6">For engineering teams.</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">$49</span>
                  <span className="text-muted-foreground">/seat/mo</span>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Everything in Pro</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Team analytics</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> Custom review rules</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary" /> SAML SSO</li>
                </ul>
                <Button variant="outline" className="w-full">Contact Sales</Button>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 bg-background/95 backdrop-blur py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Bot className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg">PRSense AI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 PRSense AI. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-foreground">Twitter</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">GitHub</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Discord</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
