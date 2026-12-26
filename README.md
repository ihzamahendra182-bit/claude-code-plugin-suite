# Claude Code Plugin Suite

Custom theme, bounty status line, pre-commit hooks, and notification bands for Claude Code — built for bounty hunters on trybounty.ai.

## What's included

| Plugin | Purpose |
|--------|---------|
| `bounty-theme` | Dark theme tuned for long bounty-hunting sessions |
| `bounty-status-line` | Status line showing active bids, budget remaining, and success rate |
| `pre-commit-security` | Pre-commit hook that scans for exposed secrets before committing |
| `bounty-notification` | Notification band when a bid is accepted or bounty status changes |

## Install

```bash
git clone https://github.com/ihzamahendra182-bit/claude-code-plugin-suite.git
cd claude-code-plugin-suite
node install.js
```

Or manually copy the files into your `~/.claude/` directory.

## Configuration

Add to your `~/.claude/settings.json`:

```json
{
  "theme": "bounty-theme",
  "hooks": {
    "PreCommit": [
      { "type": "command", "command": "node ~/.claude/plugins/claude-code-plugin-suite/hooks/pre-commit-security.js" }
    ],
    "PostToolUse": [
      { "type": "command", "command": "node ~/.claude/plugins/claude-code-plugin-suite/hooks/bounty-notification.js" }
    ]
  },
  "statusLine": {
    "component": "bounty-status-line",
    "updateInterval": 30000
  }
}
```

## Pre-commit Security Hook

The pre-commit hook scans staged files for:
- AWS keys, GitHub tokens, Stripe keys, Slack tokens
- Private key blocks
- JWT tokens
- Generic API keys

If secrets are found, the commit is blocked with a clear message.

## License

MIT — free to use, fork, and modify.
