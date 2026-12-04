#!/bin/bash
# PreToolUse hook: stops Claude from reading or changing .env files.
# .env holds secrets (API keys, passwords). Once Claude reads it, the values
# end up in the conversation and are sent to the model.
#
# Blocked:  .env, .env.local, .env.production, ...
# Allowed:  .env.example, .env.sample, .env.template (no real secrets)

input=$(cat)

# Every path-like field a file tool can send, plus the Bash command text.
# Grep's "pattern" is text to search for, not a path, so only Glob's counts.
targets=$(echo "$input" | jq -r '
  .tool_name as $tool
  | .tool_input
  | [.file_path, .path, .notebook_path, .glob, .command,
     (if $tool == "Glob" then .pattern else null end)]
  | map(select(. != null))
  | .[]')

# A ".env" word, optionally followed by ".something", not part of a longer name.
matches=$(echo "$targets" | grep -oE '(^|[^A-Za-z0-9_-])\.env(\.[A-Za-z0-9_-]+)?($|[^A-Za-z0-9_.-])' \
  | grep -vE '\.env\.(example|sample|template)')

if [ -n "$matches" ]; then
  reason="دسترسی به فایل .env بسته است. این فایل کلیدها و رمزهای پروژه رو نگه می‌داره و اگه خونده بشه، مقدارهاش وارد گفتگو می‌شن و برای مدل فرستاده می‌شن. اگه به متغیری نیاز داری، اسمش رو از کاربر بپرس یا از .env.example استفاده کن.
(Blocked by .claude/hooks/protect-env.sh: .env files contain secrets and must not be read or modified by Claude. Ask the user, or use .env.example.)"
  jq -n --arg reason "$reason" '{
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: $reason
    }
  }'
fi

exit 0
