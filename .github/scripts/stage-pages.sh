#!/usr/bin/env bash
set -euo pipefail

build="$RUNNER_TEMP/playtest-build"
stage="$RUNNER_TEMP/pages-staging"
revision="playtest/$GITHUB_SHA"
test -s "$build/index.html"
git worktree add --detach "$stage" "$GITHUB_SHA"
cd "$stage"
git switch --orphan pages-staging
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'

# Concurrent milestone builds may finish in either order. Reapply each change
# on the current site so neither the main game nor old playtest links disappear.
for attempt in 1 2 3 4 5; do
  existing=$(git ls-remote origin refs/heads/gh-pages)
  if [[ -n "$existing" ]]; then
    git fetch --no-tags --depth=1 origin refs/heads/gh-pages
    git checkout --detach --force FETCH_HEAD
    git clean -fdx
  fi

  if [[ ! -d "$revision" ]]; then
    mkdir -p "$revision"
    cp -a "$build/." "$revision/"
  fi
  if [[ "$GITHUB_REF_NAME" == main ]]; then
    main_ref=$(git ls-remote origin refs/heads/main)
    if [[ "${main_ref%%[[:space:]]*}" == "$GITHUB_SHA" ]]; then
      git rm -rq --ignore-unmatch -- . ':(exclude)playtest/**'
      cp -a "$revision/." ./
    fi
  fi

  git add --all
  if git diff --cached --quiet; then
    exit 0
  fi
  git commit -m "Publish playtest $GITHUB_SHA"
  if git push origin HEAD:refs/heads/gh-pages; then
    exit 0
  fi
  sleep "$attempt"
done

echo "Could not stage $GITHUB_SHA on gh-pages" >&2
exit 1
