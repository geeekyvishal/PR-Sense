"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, CreditCard, Zap } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Billing & Subscription</h1>
        <p className="text-muted-foreground">Manage your plan, payment methods, and billing history.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Zap className="w-32 h-32 text-primary" />
            </div>
            <div className="relative z-10">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30 mb-4">Current Plan</Badge>
              <h2 className="text-2xl font-bold mb-2">Pro Plan</h2>
              <p className="text-muted-foreground mb-6 max-w-md">
                You are currently on the Pro plan. You have access to unlimited reviews and advanced AI models.
              </p>
              
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">Monthly Usage</span>
                  <span className="text-muted-foreground">142 reviews</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "35%" }}></div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button>Manage Subscription</Button>
                <Button variant="outline">View Invoices</Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-muted-foreground" />
              Payment Method
            </h3>
            <div className="flex items-center justify-between p-4 bg-background/50 border border-border/50 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-white rounded flex items-center justify-center">
                  {/* Visa Logo Mock */}
                  <span className="text-blue-800 font-bold italic">VISA</span>
                </div>
                <div>
                  <p className="font-medium">•••• •••• •••• 4242</p>
                  <p className="text-sm text-muted-foreground">Expires 12/28</p>
                </div>
              </div>
              <Button variant="ghost">Update</Button>
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50 h-full flex flex-col">
            <h3 className="font-semibold text-lg mb-4">Plan Features</h3>
            <ul className="space-y-4 flex-1">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Unlimited PR reviews per month</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Advanced models (GPT-4o, Gemini 1.5 Pro)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Unlimited repositories</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Priority email support</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Custom review strictness</span>
              </li>
            </ul>
            <Button variant="outline" className="w-full mt-6">Downgrade to Free</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Needed mock for Badge in this file
function Badge({ className, children }: { className?: string, children: React.ReactNode }) {
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>{children}</span>;
}
