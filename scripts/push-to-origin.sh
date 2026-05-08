#!/usr/bin/env bash
# One-shot: ensure GitLab remote, commit all changes, push main.
# Run locally: npm run push:gitlab   OR   bash scripts/push-to-origin.sh
set -euo pipefail
cd "$(dirname "$0")/.."

ORIGIN_URL="${GITLAB_REMOTE:-git@gitlab.cee.redhat.com:mcarleto/summit-act1.git}"

echo "== ensure remote origin =="
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$ORIGIN_URL"
else
  git remote add origin "$ORIGIN_URL"
fi
git remote -v

echo "== branch =="
git branch --show-current
current="$(git branch --show-current)"
if [[ "$current" != "main" ]]; then
  echo "Checking out main (create if missing)…"
  git checkout -B main
fi

echo "== stage & status =="
git add -A
git status -sb

echo "== commit (if needed) =="
if git diff --cached --quiet; then
  echo "Nothing new to commit."
else
  git commit -m "Summit Act 1 demo: sync"
  echo "Committed: $(git rev-parse --short HEAD)"
fi

echo "== sync with remote (avoid non-fast-forward reject) =="
git fetch origin
if git show-ref --verify --quiet refs/remotes/origin/main; then
  git pull --rebase origin main
fi

if [[ "${FORCE_PUSH:-}" == "1" ]]; then
  echo "== push (force-with-lease — overwrites remote branch; use only if you mean it) =="
  git push --force-with-lease -u origin main
else
  echo "== push =="
  git push -u origin main
fi
echo "Push finished OK."
