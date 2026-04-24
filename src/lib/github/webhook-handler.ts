import { prisma } from "@/lib/prisma";
import { analyzePullRequest } from "@/lib/ai/review-engine";

export async function handlePullRequestEvent(payload: any) {
  const { action, pull_request, repository, installation } = payload;

  // We only want to analyze on opened or synchronize (new commits)
  if (!["opened", "synchronize", "reopened"].includes(action)) {
    return;
  }

  try {
    // 1. Log the webhook event
    await prisma.webhookEvent.create({
      data: {
        githubEventId: payload.headers?.["x-github-delivery"] || Math.random().toString(36).substring(7),
        eventType: "pull_request",
        action,
        payload: payload as any,
        processed: true
      }
    });

    console.log(`Processing PR #${pull_request.number} in ${repository.full_name}`);
    
    // In a real app we would get the diff using Octokit and GitHub App Auth
    // const diff = await getDiff(repository.owner.login, repository.name, pull_request.number, installation.id);
    
    // Mock diff for demonstration
    const mockDiff = `
    diff --git a/src/auth.ts b/src/auth.ts
    + export function login(req, res) {
    +   const user = db.query("SELECT * FROM users WHERE id=" + req.body.id);
    +   if(user) { res.send(200); }
    + }
    `;

    // 2. Analyze the PR using AI
    const analysis = await analyzePullRequest({
      title: pull_request.title,
      description: pull_request.body || "",
      diff: mockDiff,
      provider: "OPENAI" // or based on user settings
    });

    console.log("Analysis completed:", analysis.summary);

    // 3. Store the PR and review report in our database
    // For portfolio project, we skip the exact relation inserts if the repo isn't registered,
    // or we upsert it.
    
    // 4. Post comment back to GitHub
    // await postGitHubComment(repository.owner.login, repository.name, pull_request.number, installation.id, analysis);

  } catch (error) {
    console.error("Error processing PR event:", error);
  }
}

export async function handleInstallationEvent(payload: any) {
  const { action, installation, repositories } = payload;
  
  if (action === "created") {
    console.log(`New installation: ${installation.id} for ${installation.account.login}`);
    // Create installation in DB
    // Upsert repositories
  } else if (action === "deleted") {
    console.log(`Installation removed: ${installation.id}`);
    // Mark as inactive or delete from DB
  }
}
