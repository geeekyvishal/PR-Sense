import { NextRequest, NextResponse } from "next/server";
import { Webhooks } from "@octokit/webhooks";
import { handlePullRequestEvent, handleInstallationEvent } from "@/lib/github/webhook-handler";

const webhooks = new Webhooks({
  secret: process.env.GITHUB_WEBHOOK_SECRET || "development-secret",
});

export async function POST(req: NextRequest) {
  try {
    const payload = await req.text();
    const signature = req.headers.get("x-hub-signature-256") || "";
    const eventName = req.headers.get("x-github-event") || "";

    // In production, verify signature
    if (process.env.NODE_ENV === "production") {
      const isValid = await webhooks.verify(payload, signature);
      if (!isValid) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    const data = JSON.parse(payload);

    console.log(`Received GitHub Webhook: ${eventName}`);

    if (eventName === "pull_request") {
      await handlePullRequestEvent(data);
    } else if (eventName === "installation" || eventName === "installation_repositories") {
      await handleInstallationEvent(data);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}
