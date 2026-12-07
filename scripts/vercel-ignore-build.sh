#!/bin/sh
# Vercel skips the build only when this script exits 0.
previous=${VERCEL_GIT_PREVIOUS_SHA:-}
case "$previous" in
  ''|*[!0123456789abcdefABCDEF]*)
    echo 'Build: no usable previous Vercel commit.'
    exit 1
    ;;
esac

base=$(git rev-parse --verify --quiet "$previous^{commit}") || {
  echo 'Build: the previous Vercel commit is missing from this checkout.'
  exit 1
}
head=$(git rev-parse --verify --quiet 'HEAD^{commit}') || exit 1

# A deliberate redeploy of the same revision may be applying new configuration.
if [ "$base" = "$head" ] || ! git merge-base --is-ancestor "$base" "$head"; then
  echo 'Build: same revision redeploy or no comparable deployment history.'
  exit 1
fi

if git diff --quiet --no-ext-diff --no-textconv --no-renames "$base" "$head" -- . \
  ':(top,exclude)docs' \
  ':(top,exclude)README.md' \
  ':(top,exclude)AGENTS.md' \
  ':(top,exclude)CLAUDE.md'; then
  echo 'Skip: no changes outside documentation since the last successful deployment.'
  exit 0
fi

echo 'Build: non-documentation changes or the diff could not be verified.'
exit 1
