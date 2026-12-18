<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:rocketscreens-git-workflow -->

## Mandatory Git Commit & Push Workflow

1. **Always commit and push after completing a change (and before starting the next change):**
   - Whenever a task or feature change is completed and verified (`type-check` / `lint` / `build` as applicable), check `git status`.
   - Before starting any new requested change, if there are uncommitted changes from the previous change, commit them with a clear message and push to `origin main` (`git add -A && git commit -m "..." && git push origin main`) — or remind and push immediately so each change is cleanly saved on GitHub before the next one begins.
2. **Never leave previous completed changes uncommitted** when moving on to the next task.

<!-- END:rocketscreens-git-workflow -->
