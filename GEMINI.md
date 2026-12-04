# Project Rules

## Auto-Commit & Push to Git
After completing any requested code or configuration changes in this workspace:
1. Verify the build passes (e.g. `npm run build` if source files changed).
2. Check `git status` to ensure only intended files are modified (never commit secrets or `.env` files).
3. Stage all changes (`git add -A`), commit with a clear, concise commit message describing the change (`git commit -m "..."`), and push to the remote (`git push`).
