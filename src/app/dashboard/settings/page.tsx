"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your account and AI preferences.</p>
      </div>

      <Tabs defaultValue="ai" className="w-full">
        <TabsList className="bg-muted/50 p-1 rounded-lg inline-flex mb-6">
          <TabsTrigger value="ai" className="rounded-md">AI Engine</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-md">Notifications</TabsTrigger>
          <TabsTrigger value="account" className="rounded-md">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="ai" className="space-y-6 m-0">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h2 className="text-xl font-semibold mb-4">AI Configuration</h2>
            <div className="space-y-6">
              <div className="space-y-3">
                <Label>AI Provider</Label>
                <div className="flex gap-4">
                  <div className="flex-1 p-4 border border-primary bg-primary/5 rounded-lg flex items-center justify-between cursor-pointer">
                    <span className="font-medium">OpenAI</span>
                    <Badge className="bg-primary">Active</Badge>
                  </div>
                  <div className="flex-1 p-4 border border-border/50 bg-background/50 rounded-lg flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors">
                    <span className="font-medium text-muted-foreground">Groq</span>
                  </div>
                  <div className="flex-1 p-4 border border-border/50 bg-background/50 rounded-lg flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors">
                    <span className="font-medium text-muted-foreground">Gemini</span>
                  </div>
                </div>
              </div>

              <Separator className="bg-border/50" />

              <div className="space-y-3">
                <Label>Review Tone</Label>
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1 bg-background/50">Professional</Button>
                  <Button variant="default" className="flex-1">Strict & Direct</Button>
                  <Button variant="outline" className="flex-1 bg-background/50">Friendly & Mentor</Button>
                </div>
              </div>

              <Separator className="bg-border/50" />

              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label>Review Strictness</Label>
                  <span className="text-sm text-muted-foreground">High</span>
                </div>
                <Slider defaultValue={[80]} max={100} step={1} className="py-4" />
                <p className="text-sm text-muted-foreground">Higher strictness will catch more minor issues but may produce more noise.</p>
              </div>
              
              <div className="flex justify-end pt-4">
                <Button>Save Changes</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 m-0">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h2 className="text-xl font-semibold mb-4">Notification Preferences</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Email Alerts</Label>
                  <p className="text-sm text-muted-foreground">Receive daily summaries of AI reviews.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-border/50" />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Slack Integration</Label>
                  <p className="text-sm text-muted-foreground">Post reviews directly to a Slack channel.</p>
                </div>
                <Button variant="outline">Connect Slack</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="space-y-6 m-0">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border/50">
            <h2 className="text-xl font-semibold mb-4">Account Details</h2>
            <div className="space-y-4 max-w-md">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue="John Doe" className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue="john@example.com" disabled className="bg-muted/50" />
              </div>
              <Button className="mt-2">Update Profile</Button>
            </div>
          </Card>

          <Card className="p-6 border-destructive/50 bg-destructive/5 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-2 text-destructive">Danger Zone</h2>
            <p className="text-sm text-muted-foreground mb-4">Once you delete your account, there is no going back. Please be certain.</p>
            <Button variant="destructive">Delete Account</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
