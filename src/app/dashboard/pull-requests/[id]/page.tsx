"use client";

import { useParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  GitPullRequest, 
  AlertTriangle, 
  CheckCircle, 
  ShieldAlert, 
  Lightbulb, 
  TerminalSquare 
} from "lucide-react";

export default function PRDetailPage() {
  const params = useParams();
  const id = params.id;

  // Mock data for the specific PR
  const review = {
    summary: "Added a new login handler but introduced a critical SQL injection vulnerability. The auth mechanism relies on direct string concatenation with user input.",
    riskLevel: "high",
    qualityScore: 40,
    issuesFound: [
      {
        type: "bug",
        description: "Response is sent without proper headers or payload formatting.",
        severity: "medium",
        file: "src/auth.ts",
        line: 3
      }
    ],
    securityAlerts: [
      {
        description: "Critical SQL Injection vulnerability. String concatenation is used in a database query with user input.",
        severity: "critical"
      }
    ],
    suggestions: [
      "Use parameterized queries or an ORM like Prisma instead of string concatenation.",
      "Add validation for req.body.id before using it."
    ],
    testRecommendations: [
      "Add integration tests for the login endpoint.",
      "Add security tests sending malicious payloads in req.body.id to ensure they are handled safely."
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight">fix: SQL injection in auth service</h1>
            <span className="text-muted-foreground text-xl">#45</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20">Open</Badge>
            <span>janedoe wants to merge 1 commit into main</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Re-analyze PR</Button>
          <Button>View on GitHub</Button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="md:col-span-3 space-y-6">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-primary" />
              </span>
              AI Summary
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {review.summary}
            </p>
          </Card>

          <Tabs defaultValue="issues" className="w-full">
            <TabsList className="w-full justify-start bg-muted/50 border-b border-border/50 rounded-none p-0 h-auto">
              <TabsTrigger value="issues" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none py-3 px-6">
                Issues ({review.issuesFound.length})
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none py-3 px-6">
                Security ({review.securityAlerts.length})
              </TabsTrigger>
              <TabsTrigger value="suggestions" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none py-3 px-6">
                Suggestions ({review.suggestions.length})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="issues" className="p-0 mt-4 space-y-4">
              {review.issuesFound.map((issue, i) => (
                <Card key={i} className="p-4 border-l-4 border-l-yellow-500 bg-card/50 backdrop-blur">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-lg mb-1">{issue.description}</h4>
                      <p className="text-sm text-muted-foreground font-mono bg-muted/50 inline-block px-2 py-1 rounded">
                        {issue.file} : L{issue.line}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-yellow-500 border-yellow-500/50">Bug</Badge>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="security" className="p-0 mt-4 space-y-4">
              {review.securityAlerts.map((alert, i) => (
                <Card key={i} className="p-4 border-l-4 border-l-destructive bg-destructive/5 backdrop-blur">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <ShieldAlert className="w-5 h-5 text-destructive mt-0.5" />
                      <div>
                        <h4 className="font-medium text-lg mb-1 text-destructive">{alert.description}</h4>
                        <p className="text-sm text-muted-foreground">This is a critical security vulnerability that must be fixed before merging.</p>
                      </div>
                    </div>
                    <Badge variant="destructive">Critical</Badge>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="suggestions" className="p-0 mt-4 space-y-4">
              {review.suggestions.map((suggestion, i) => (
                <Card key={i} className="p-4 bg-card/50 backdrop-blur border-border/50">
                  <div className="flex gap-3">
                    <Lightbulb className="w-5 h-5 text-yellow-500 mt-0.5" />
                    <p className="font-medium">{suggestion}</p>
                  </div>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h3 className="font-semibold mb-4 text-lg">Review Overview</h3>
            <div className="space-y-4">
              <div>
                <span className="text-sm text-muted-foreground block mb-1">Quality Score</span>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold text-destructive">{review.qualityScore}</span>
                  <span className="text-muted-foreground pb-1">/ 100</span>
                </div>
              </div>
              <div className="pt-4 border-t border-border/50">
                <span className="text-sm text-muted-foreground block mb-2">Risk Level</span>
                <Badge variant="destructive" className="w-full justify-center py-1.5 text-sm uppercase tracking-wider">
                  {review.riskLevel} Risk
                </Badge>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h3 className="font-semibold mb-4 text-lg flex items-center gap-2">
              <TerminalSquare className="w-5 h-5 text-muted-foreground" />
              Test Plans
            </h3>
            <ul className="space-y-3 list-disc list-inside text-sm text-muted-foreground">
              {review.testRecommendations.map((test, i) => (
                <li key={i} className="leading-relaxed">{test}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
