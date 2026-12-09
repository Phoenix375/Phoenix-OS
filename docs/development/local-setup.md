# Local Development Setup

## Prerequisites

Install Git, Node.js LTS and Visual Studio Code. Confirm the selected frontend framework and package manager before generating the application workspace.

## Clone the repository

```bash
git clone https://github.com/Phoenix375/Phoenix-OS.git
cd Phoenix-OS
```

## Environment

When application integration begins, copy `.env.example` to the framework-appropriate local environment file and add the public project URL and publishable/anonymous key. Never add service-role keys to frontend environment variables.

## Current repository state

The repository currently contains architecture and development documentation. The production web application, Supabase migrations, CI workflow and deployment configuration have not yet been established. Do not expect `npm run dev` to work until the app workspace is bootstrapped.

## Branch workflow

```bash
git switch -c docs/your-change
git status
git add .
git commit -m "docs: describe your change"
git push -u origin docs/your-change
```

Open a pull request into `main`.
