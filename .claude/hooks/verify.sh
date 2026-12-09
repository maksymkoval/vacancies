#!/usr/bin/env bash
set -u
cd "$CLAUDE_PROJECT_DIR" || exit 0

marker=.claude/.checks-pending
[ -f "$marker" ] || exit 0
rm -f "$marker"

retrying=$(jq -r '.stop_hook_active // false')

if output=$({ npx --no-install tsc -b && npx --no-install vitest run --reporter=dot; } 2>&1); then
  exit 0
fi

summary=$(printf '%s\n' "$output" | tail -n 40)
if [ "$retrying" = "true" ]; then
  jq -n --arg msg "Typecheck/tests still failing after a fix attempt:
$summary" '{systemMessage: $msg}'
  exit 0
fi
printf 'Typecheck or tests failed after your changes. Fix them before finishing:\n%s\n' "$summary" >&2
exit 2
