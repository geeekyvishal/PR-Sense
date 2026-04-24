"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitPullRequest, GitMerge, GitCommit, Clock, AlertTriangle, Bug } from "lucide-react";

export default function PullRequestsPage() {
  const prs = [
    {
      id: "1",
      number: 142,
      title: "feat: Add new dashboard layout",
      repo: "frontend-monorepo",
      author: "johndoe",
      status: "open",
      risk: "low",
      score: 95,
      time: "2h ago"
    },
    {
      id: "2",
      number: 45,
      title: "fix: SQL injection in auth service",
      repo: "backend-api",
      author: "janedoe",
      status: "open",
      risk: "high",
      score: 40,
      time: "5h ago"
    },
    {
      id: "3",
      number: 89,
      title: "chore: update dependencies",
      repo: "shared-utils",
      author: "dependabot",
      status: "merged",
      risk: "low",
      score: 100,
      time: "1d ago"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">Pull Requests</h1>
          <p className="text-muted-foreground">View and manage AI code reviews for your PRs.</p>
        </div>
        <Button variant="outline">Sync Repositories</Button>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/50 divide-y divide-border/50">
        {prs.map((pr) => (
          <div key={pr.id} className="p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between hover:bg-muted/20 transition-colors">
            <div className="flex items-start gap-3">
              <div className="mt-1">
                {pr.status === "merged" ? (
                  <GitMerge className="w-5 h-5 text-purple-500" />
                ) : (
                  <GitPullRequest className="w-5 h-5 text-emerald-500" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Link href={`/dashboard/pull-requests/${pr.id}`} className="font-semibold text-lg hover:text-primary transition-colors">
                    {pr.title}
                  </Link>
                  <span className="text-muted-foreground">#{pr.number}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{pr.repo}</span>
                  <span>opened by {pr.author}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {pr.time}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Badge variant={pr.risk === "high" ? "destructive" : "secondary"}>
                {pr.risk === "high" ? <AlertTriangle className="w-3.5 h-3.5 mr-1" /> : <GitCommit className="w-3.5 h-3.5 mr-1" />}
                {pr.risk} risk
              </Badge>
              <div className="flex flex-col items-end">
                <span className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Quality</span>
                <span className={`font-bold ${pr.score < 50 ? "text-destructive" : pr.score < 80 ? "text-yellow-500" : "text-emerald-500"}`}>{pr.score}/100</span>
              </div>
              <Link href={`/dashboard/pull-requests/${pr.id}`}>
                <Button variant="ghost" size="sm" className="ml-2">View Review</Button>
              </Link>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
