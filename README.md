# lexicon

A personal vocabulary coach for your agent. You feed it words you meet, and it feeds them back to you — woven naturally into short texts it writes, so the words stick.

## What it does

- **`/lexicon <word>`** adds a word. If the word isn't in your usual language, it shows a translation (and a transliteration when the script differs) — once, and only once.
- **`/lexicon`** writes a short text that uses two or three of your saved words so naturally you barely notice them.
- **`/lexicon list`** shows everything you're learning.
- **`/lexicon remove <word>`** drops words you've learned.

## Install

Copy the `SKILL.md` (or the whole folder) into your agent's skills directory.

OpenCode:

```
~/.config/opencode/skill/lexicon/SKILL.md
```

Claude Code:

```
~/.claude/skills/lexicon/SKILL.md
```

## Storage

Words are kept in one JSON file: `~/.config/opencode/lexicon/words.json`. It's created on first use and shared across all your sessions, so your vocabulary follows you everywhere.

## Example

```
> /lexicon さびしい
Added "さびしい". It means "lonely" (sabishii).

> /lexicon
The train pulled away and the platform emptied. It's a strange, sabishii feeling
to watch the last light of a town you just left. ...
```

## License

[MIT](LICENSE)
