"use client";

import { Card } from "@/components/ui/card";
import { 
  GitPullRequest, 
  Bug, 
  Clock, 
  Activity, 
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const data = [
  { name: "Mon", reviews: 12 },
  { name: "Tue", reviews: 19 },
  { name: "Wed", reviews: 15 },
  { name: "Thu", reviews: 22 },
  { name: "Fri", reviews: 28 },
  { name: "Sat", reviews: 5 },
  { name: "Sun", reviews: 8 },
];

const recentActivity = [
  {
    id: 1,
    type: "review",
    title: "Reviewed PR #142",
    repo: "frontend-monorepo",
    time: "2 hours ago",
    icon: <CheckCircle className="w-4 h-4 text-emerald-500" />
  },
  {
    id: 2,
    type: "security",
    title: "Security Warning Raised",
    repo: "auth-service",
    time: "5 hours ago",
    icon: <AlertTriangle className="w-4 h-4 text-destructive" />
  },
  {
    id: 3,
    type: "review",
    title: "Reviewed PR #45",
    repo: "backend-api",
    time: "1 day ago",
    icon: <CheckCircle className="w-4 h-4 text-emerald-500" />
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what PRSense AI has done lately.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6 flex flex-col justify-between bg-card/50 backdrop-blur-sm border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">PRs Reviewed</span>
            <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
              <GitPullRequest className="w-4 h-4 text-primary" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold">1,284</div>
            <p className="text-xs text-muted-foreground mt-1"><span className="text-emerald-500">+12%</span> from last month</p>
          </div>
        </Card>

        <Card className="p-6 flex flex-col justify-between bg-card/50 backdrop-blur-sm border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Bugs Found</span>
            <div className="w-8 h-8 rounded-md bg-destructive/10 flex items-center justify-center">
              <Bug className="w-4 h-4 text-destructive" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold">342</div>
            <p className="text-xs text-muted-foreground mt-1"><span className="text-emerald-500">+5%</span> from last month</p>
          </div>
        </Card>

        <Card className="p-6 flex flex-col justify-between bg-card/50 backdrop-blur-sm border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Time Saved</span>
            <div className="w-8 h-8 rounded-md bg-blue-500/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-blue-500" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold">142h</div>
            <p className="text-xs text-muted-foreground mt-1">Based on avg 15m per review</p>
          </div>
        </Card>

        <Card className="p-6 flex flex-col justify-between bg-card/50 backdrop-blur-sm border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Team Score</span>
            <div className="w-8 h-8 rounded-md bg-emerald-500/10 flex items-center justify-center">
              <Activity className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-bold">94/100</div>
            <p className="text-xs text-muted-foreground mt-1"><span className="text-emerald-500">+2</span> points this week</p>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4 p-6 bg-card/50 backdrop-blur-sm border-border/50 flex flex-col">
          <div className="mb-4">
            <h3 className="font-semibold text-lg">Reviews Over Time</h3>
            <p className="text-sm text-muted-foreground">Total PR reviews processed this week.</p>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.1} vertical={false} />
                <XAxis dataKey="name" stroke="currentColor" strokeOpacity={0.5} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="currentColor" strokeOpacity={0.5} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Line type="monotone" dataKey="reviews" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="col-span-3 p-6 bg-card/50 backdrop-blur-sm border-border/50">
          <div className="mb-4">
            <h3 className="font-semibold text-lg">Recent Activity</h3>
            <p className="text-sm text-muted-foreground">Latest actions performed by PRSense AI.</p>
          </div>
          <div className="space-y-6 mt-6">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center shrink-0 border border-border/50">
                  {activity.icon}
                </div>
                <div>
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.repo} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
