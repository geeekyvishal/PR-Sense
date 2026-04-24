"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Search, GitBranch, Settings as SettingsIcon, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const repositories = [
  { id: 1, name: "frontend-monorepo", private: true, enabled: true, lastReview: "2h ago", prsCount: 42 },
  { id: 2, name: "backend-api", private: true, enabled: true, lastReview: "5h ago", prsCount: 156 },
  { id: 3, name: "shared-utils", private: false, enabled: false, lastReview: "1w ago", prsCount: 12 },
  { id: 4, name: "infrastructure-as-code", private: true, enabled: true, lastReview: "1d ago", prsCount: 8 }
];

export default function RepositoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">Repositories</h1>
          <p className="text-muted-foreground">Manage GitHub repositories connected to PRSense AI.</p>
        </div>
        <Button className="bg-[#2da44e] hover:bg-[#2c974b] text-white">
          <GitBranch className="w-4 h-4 mr-2" />
          Add Repository
        </Button>
      </div>

      <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search repositories..." className="pl-9 bg-background/50" />
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Showing {repositories.length} repositories</span>
          </div>
        </div>

        <div className="space-y-4">
          {repositories.map((repo) => (
            <div key={repo.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 rounded-lg border border-border/50 bg-background/50 hover:bg-muted/20 transition-colors">
              <div className="flex items-start gap-4 mb-4 md:mb-0">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0 border border-border">
                  <GitBranch className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{repo.name}</h3>
                    <Badge variant="outline" className="text-xs uppercase px-2 py-0.5 border-border/50">
                      {repo.private ? "Private" : "Public"}
                    </Badge>
                  </div>
                  <div className="flex text-sm text-muted-foreground gap-4">
                    <span>{repo.prsCount} PRs reviewed</span>
                    <span>•</span>
                    <span>Last active {repo.lastReview}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full md:w-auto pl-14 md:pl-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{repo.enabled ? "Enabled" : "Disabled"}</span>
                  <Switch checked={repo.enabled} />
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" title="Settings">
                    <SettingsIcon className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  <Button variant="ghost" size="icon" title="View on GitHub">
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
