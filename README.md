# lexicon

A personal vocabulary coach for your agent. You feed it words you meet, and it feeds them back to you — woven naturally into short texts it writes, so the words stick.

It works with any agent that can read a skill or custom instructions, on Linux, macOS and Windows. The
[lexicon widget for Omalauncher](https://github.com/Yoshkin-Code/omalauncher-lexicon-widget) reads and
writes the same list, so a word added on the home screen shows up here, and the other way round.

## What it does

- **`/lexicon <word>`** adds a word. If the word isn't in your usual language, it shows a translation (and a transliteration when the script differs) — once, and only once.
- **`/lexicon`** writes a short text that uses two or three of your saved words so naturally you barely notice them.
- **`/lexicon list`** shows everything you're learning.
- **`/lexicon remove <word>`** drops words you've learned.
- **`/lexicon prune`** offers to drop words older than a month so the list stays short.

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

Cursor:

```
~/.cursor/skills/lexicon/SKILL.md   # all your projects
.cursor/skills/lexicon/SKILL.md     # one project
```

ChatGPT has no skills folder. Paste the contents of `SKILL.md` into the instructions of a custom GPT, or into a ChatGPT project's instructions.

## Apply to every answer

By default the skill only acts when you type a `/lexicon` command. To weave your saved words into everything the agent writes, add a line like this to your global instructions:

```
When you write any text, weave in the user's saved words from ~/.lexicon/words.json, following the lexicon skill's rules.
```

Put it in `~/.config/opencode/AGENTS.md` for OpenCode, or `~/.claude/CLAUDE.md` for Claude Code. On Windows, write `%USERPROFILE%\.lexicon\words.json` instead.

## Storage

Words are kept in one JSON file in your home folder: `~/.lexicon/words.json` (on Windows,
`%USERPROFILE%\.lexicon\words.json`). It's created on first use and shared across all your sessions, so
your vocabulary follows you everywhere. Each entry is:

```json
{ "word": "serendipity", "added": "2026-12-06", "used": 2 }
```

`used` counts how many times the agent has woven the word into a reply. The home-screen widget may keep
short explanations beside the list in `notes.json`; that file is the widget's cache, not part of the list.

## The widget

[Yoshkin-Code/omalauncher-lexicon-widget](https://github.com/Yoshkin-Code/omalauncher-lexicon-widget)
is a 2×2 Omalauncher tile for the same list: add a word by typing or dictating it, see the full list, edit
a word, and ask the default AI agent for a short explanation in your language. It is optional; the skill
works on its own.

## Example

```
> /lexicon serendipity
Added "serendipity".

> /lexicon
The library gave me the book I hadn't known I wanted — a small serendipity
between the stacks, waiting for the right reader. ...
```

A word stays exactly as you saved it, and turns up only in a text written in the same language. Add an English word and it appears in English texts; add a Chinese word and it appears in Chinese texts. It is never translated or transliterated into a text in another language.

## License

[MIT](LICENSE)
