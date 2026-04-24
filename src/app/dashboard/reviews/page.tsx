"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, GitPullRequest, ExternalLink, ShieldAlert, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    id: 1,
    prTitle: "fix: SQL injection in auth service",
    repo: "backend-api",
    type: "security",
    comment: "Critical SQL Injection vulnerability. String concatenation is used in a database query with user input. Please use parameterized queries or an ORM.",
    time: "2 hours ago",
    status: "action_required"
  },
  {
    id: 2,
    prTitle: "feat: Add new dashboard layout",
    repo: "frontend-monorepo",
    type: "suggestion",
    comment: "Consider extracting this complex state logic into a custom hook for better reusability and testing.",
    time: "5 hours ago",
    status: "resolved"
  },
  {
    id: 3,
    prTitle: "chore: update dependencies",
    repo: "shared-utils",
    type: "approval",
    comment: "LGTM. All dependencies updated correctly without breaking changes detected.",
    time: "1 day ago",
    status: "merged"
  }
];

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Reviews & Comments</h1>
        <p className="text-muted-foreground">Recent review comments posted by PRSense AI across your repositories.</p>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className="p-5 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="pt-1 hidden md:block">
                {review.type === "security" ? (
                  <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                    <ShieldAlert className="w-5 h-5 text-destructive" />
                  </div>
                ) : review.type === "suggestion" ? (
                  <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-emerald-500" />
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <GitPullRequest className="w-3.5 h-3.5" />
                      <span className="font-medium">{review.repo}</span>
                      <span>•</span>
                      <span>{review.time}</span>
                    </div>
                    <Link href="#" className="font-semibold hover:text-primary transition-colors">
                      {review.prTitle}
                    </Link>
                  </div>
                  <Badge variant={review.type === "security" ? "destructive" : review.type === "suggestion" ? "outline" : "secondary"}>
                    {review.type === "security" ? "Security" : review.type === "suggestion" ? "Suggestion" : "Approved"}
                  </Badge>
                </div>
                
                <div className="bg-muted/30 p-4 rounded-lg border border-border/30 text-sm leading-relaxed">
                  {review.comment}
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Status: <span className="font-medium text-foreground">{review.status === 'action_required' ? 'Action Required' : review.status === 'resolved' ? 'Resolved' : 'Merged'}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View on GitHub
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
