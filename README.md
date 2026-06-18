# PRSense AI 🚀

Your AI Code Review Teammate. Automated PR summaries, bug detection, security checks, and actionable review comments directly inside GitHub.

## Overview

PRSense AI is a production-grade SaaS web application that acts as an intelligent GitHub Pull Request Review Bot (similar to CodeRabbit). It analyzes code changes using advanced AI models (GPT-4o, Gemini 1.5 Pro) and posts valuable feedback directly to GitHub PRs.

### Core Features
- **AI PR Summaries**: Short human-readable summaries of what changed.
- **Bug Detection**: Catches null pointers, infinite loops, and logic errors.
- **Security Checks**: Identifies hardcoded secrets and SQL injection risks.
- **Refactoring Advice**: Provides actionable suggestions to improve code modularity.
- **Test Recommendations**: Generates test scenarios based on changes.

## Tech Stack
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API Routes, GitHub App Integration, Webhooks handling
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Clerk
- **AI**: Pluggable providers (OpenAI, Groq, Gemini)
- **Charts**: Recharts

  <img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/d4edd925-1266-4d52-991d-769e22fea40f" />



## Setup Guide

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Clerk Account
- GitHub App Configuration
- OpenAI / Groq / Gemini API Keys

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/prsense-ai.git
   cd prsense-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Copy `.env.example` to `.env` and fill in your keys:
   ```bash
   cp .env.example .env
   ```

4. **Database Migration**
   Run Prisma migrations to set up your PostgreSQL database:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

PRSense AI is optimized for Vercel deployment.
1. Push your code to GitHub.
2. Import the project in Vercel.
3. Add all the Environment Variables from your `.env` file to Vercel.
4. Deploy!

For the backend webhooks, ensure you expose your endpoint (`/api/webhooks/github`) publicly or use Ngrok/Localtunnel for local webhook testing.

---

*Designed with a focus on premium modern aesthetic (dark mode first, glassmorphism, Recharts, Framer Motion).*
