#!/bin/sh
# Build the site and add the built pages to the gh-pages branch, which GitHub Pages serves.
set -e
cd "$(dirname "$0")/.."
npm run build
touch dist/.nojekyll   # without this, GitHub skips folders that start with an underscore
index=$(mktemp -u)
GIT_INDEX_FILE="$index" git --work-tree=dist add -A -f .
tree=$(GIT_INDEX_FILE="$index" git write-tree)
git fetch -q origin gh-pages 2>/dev/null || true
parent=$(git rev-parse -q --verify refs/remotes/origin/gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Publish")
git push origin "$commit:refs/heads/gh-pages"
