import OpenAI from "openai";

// Using OpenAI as default. We could also support Groq and Gemini.
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "dummy-key",
});

interface PRData {
  title: string;
  description: string;
  diff: string;
  provider: string;
}

export async function analyzePullRequest(data: PRData) {
  const prompt = `
    You are an expert Senior Software Engineer performing a code review.
    Review the following Pull Request.
    
    Title: ${data.title}
    Description: ${data.description}
    Diff:
    ${data.diff}
    
    Respond in JSON format matching this schema:
    {
      "summary": "Short human-readable summary of what changed",
      "riskLevel": "low" | "medium" | "high",
      "qualityScore": number (0-100),
      "issuesFound": [
        { "type": "bug", "description": "...", "severity": "high", "file": "...", "line": 12 }
      ],
      "securityAlerts": [
        { "description": "SQL injection risk", "severity": "critical" }
      ],
      "suggestions": ["Extract function", "Add tests"],
      "testRecommendations": ["Test for null user ID"]
    }
  `;

  // In production, we'd actually call the AI:
  // const response = await openai.chat.completions.create({
  //   model: "gpt-4-turbo",
  //   messages: [{ role: "user", content: prompt }],
  //   response_format: { type: "json_object" }
  // });
  
  // return JSON.parse(response.choices[0].message.content);

  // Mock response for portfolio demonstration
  return {
    summary: "Added a new login handler but introduced a critical SQL injection vulnerability.",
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
}
