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
- **`/lexicon rate <percent>`** sets how often saved words turn up in ordinary replies — 2 percent by default.
- **`/lexicon mode <chat|voice|both>`** sets which replies carry a saved word — written, spoken, or both.
- **`/lexicon storage [local|space]`** reports or selects an available storage backend.

## Install

This is two steps, and the second one is offered every time, not left for the user to find: a skill alone
is read when it loads, and a long chat drifts away from it.

### 1. The skill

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

**ChatGPT:** use the ready-to-copy [instructions adapter](plugin/chatgpt/README.md) for chat, voice, or both. It supports a shared ChatGPT Space Page using authorized Page tools; local files remain independent.

**Finish the install by offering the second step**, whether the user installs the skill by hand or asks
an agent to do it for them. Say what it buys and how it looks in their agent, then let them decide; a user
who says no keeps the instructions-only route under [Apply to every answer](#apply-to-every-answer).

### 2. Make it stick: the plugin

A plugin puts the list and the rule in front of the model on every request, so saved words keep coming
back without anyone remembering to look, and the counts keep moving. It adds no words and changes no rule.

**OpenCode** has one bundled in `plugin/opencode`. Copy the folder and list it in
`~/.config/opencode/opencode.json`:

```
cp -r plugin/opencode ~/.config/opencode/plugins/lexicon
```

```json
{
  "plugins": ["/home/me/.config/opencode/plugins/lexicon"]
}
```

It reads `words.json` and `config.json` fresh each time, so `/lexicon`, the home-screen widget and the
agent stay one list. With an empty list, or without the folder, it stays silent.

**Other agents:** if no adapter is provided, build the same thing its own way. Read
`plugin/opencode/index.js` — it is the whole contract. On every request it reads `~/.lexicon/words.json`
and `rate` and `mode` from `config.json`, appends the words with their `used` counts and the rule as system
text, and writes nothing. Do that with whatever the agent offers for a request: a `SessionStart` or
`UserPromptSubmit` hook in `~/.claude/settings.json` for Claude Code, rules or a hook for Cursor, an
`AGENTS.md` for Codex, custom instructions for ChatGPT. Where the agent has no such hook, the line under
[Apply to every answer](#apply-to-every-answer) is the closest it gets.

For local mode, keep the paths and the file format exactly as they are: the skill, the plugin and the
[home-screen widget](https://github.com/Yoshkin-Code/omalauncher-lexicon-widget) all read the same two
files.

The first time the skill is used, the agent asks once how often saved words should appear in its replies
(2 percent by default) and in which mode — chat, voice, or both (both by default). The answers are saved,
so the question is asked only once.

## How often words appear

By default a saved word turns up in about two replies out of a hundred — roughly one in fifty. That keeps
the vocabulary present without getting in the way. The rest of the time the agent writes as usual.

Change it at any time:

```
> /lexicon rate 5
Rate is now 5 percent — about one reply in twenty uses a saved word.
```

The number is the share of texts, not of words: a reply that uses one uses a single word. The
`/lexicon` command itself always writes with your words, whatever the rate.

Even at 100 the rate stays a wish, not a quota: a word appears only where it fits the meaning of the reply,
and a reply with no room for one is written without it.

## Where words appear

By default a saved word can turn up in any reply — written or spoken. Narrow it with `/lexicon mode`:

```
> /lexicon mode chat
Words now appear only in written replies.
```

`chat` keeps words to typed conversations, `voice` keeps them to spoken ones, and `both` (the default)
lets them into either. In a written reply you see the spelling; in a spoken one you hear it. To tell which
mode a reply is in, the agent uses whatever the host gives it — a "voice" tag in its instructions, the
agent it runs as, or your own words — and treats a reply it can't place as chat.

## Apply to every answer

By default the skill only acts when you type a `/lexicon` command. To weave your saved words into everything the agent writes, add a line like this to your global instructions:

```
When you write any text, weave in the user's saved words from ~/.lexicon/words.json, following the lexicon skill's rules.
```

Put it in `~/.config/opencode/AGENTS.md` for OpenCode, or `~/.claude/CLAUDE.md` for Claude Code. On Windows, write `%USERPROFILE%\.lexicon\words.json` instead.

This is the fallback for an agent with no plugin or hook. Where there is one, the plugin from
[step 2](#2-make-it-stick-the-plugin) is the sturdier way to the same end: it needs no file of yours, and
it carries the current list, not just a pointer to it.

## Storage

Use `/lexicon storage` to report the active backend. ChatGPT's adapter can use a shared editable JSON Page in a Space named Lexicon; see [ChatGPT setup](plugin/chatgpt/README.md). Claude Code and OpenCode use local storage by default. Switching storage does not migrate data automatically.

### Local storage

Words are kept in one JSON file in your home folder: `~/.lexicon/words.json` (on Windows,
`%USERPROFILE%\.lexicon\words.json`). It's created on first use and shared across all your sessions, so
your vocabulary follows you across sessions on that device. Each entry is:

```json
{ "word": "serendipity", "added": "2026-12-06", "used": 2 }
```

`used` counts how many times the agent has woven the word into a reply. The home-screen widget may keep
short explanations beside the list in `notes.json`; that file is the widget's cache, not part of the list.

A word is stored in one shape, whatever shape you typed: lower case, single spaces, no punctuation around
it. `Serendipity.` is saved as `serendipity` and `Word!` next to a saved `word` is reported as already
there. Punctuation that belongs inside a word, like a hyphen or an apostrophe, stays.

The settings live in `config.json` in the same folder:

```json
{ "rate": 2, "mode": "both" }
```

They are kept apart from the words so the widget, which reads `words.json`, is unaffected.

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

A word stays exactly as saved — lower case, no stray punctuation — and turns up only in a text written in the same language. Add an English word and it appears in English texts; add a Chinese word and it appears in Chinese texts. It is never translated or transliterated into a text in another language.

## License

[MIT](LICENSE)
