---
name: lexicon
description: >
  Personal vocabulary coach. Add words with "/lexicon <word>" — it saves the word and, when the
  word is not in your usual language, shows its translation (shown once, never stored). Run
  "/lexicon" without arguments to write a short text that weaves your saved words in naturally.
  Use "/lexicon list" to view, "/lexicon remove <word>" to drop words you have learned,
  "/lexicon prune" to offer to drop words older than a month, "/lexicon rate <percent>" to set
  how often saved words show up in your replies, and "/lexicon mode" to choose whether they show
  in chat, voice or both.
---

# Lexicon

A personal vocabulary that grows as you meet new words, and a writer that makes you meet them again.

This skill works on any OS and with any agent that can read a skill or custom instructions: it only
needs one plain JSON file, no shell tools. It uses the same list as the
[lexicon widget for Omalauncher](https://github.com/Yoshkin-Code/omalauncher-lexicon-widget), so a word
saved on the home screen shows up here, and the other way round.

## Storage

Words live in one JSON file in the user's home folder:

- Linux and macOS: `~/.lexicon/words.json`
- Windows: `%USERPROFILE%\.lexicon\words.json`

Resolve the home folder the way your platform does. Create the folder (`.lexicon`) and the file if they
are missing, and keep it valid JSON. Each entry is an object:

```json
{ "word": "example", "added": "2026-12-06", "used": 2 }
```

The `added` date records when each word was saved. It's used to spot words the user has long since
learned, so they can be offered for removal and the list stays short enough to scan quickly. `used`
counts how many times you have woven the word into a reply; leave it at 0 (or out) for new words, and
bump it each time the word actually shows up in what you write.

The file is the single source of truth for what the user is learning. Read it fresh before acting, and
write it back after every change. When the list is long, keep only the words you actually use in your
reply — never paste the whole list into an answer.

## Word form

A word is stored in one shape, whatever shape it arrives in:

- **lower case** — `Serendipity` and `SERENDIPITY` both become `serendipity`
- **one space between words** — trim the ends, collapse runs of spaces
- **no punctuation around it** — drop dots, commas, quotes, brackets, asterisks and the like at the
  start and end; keep what belongs inside the word, such as a hyphen or an apostrophe

Normalize before the duplicate check, so `Word.` does not land next to `word`. The normalized form is
what the file holds, what counts as "already saved", and what the texts use — exactly as saved.

The home-screen widget may keep short explanations beside the list in `notes.json`, the same folder. That
file is a cache for the widget, not part of the list: don't read it when writing with the words, and don't
write to it.

## Settings

One small file beside the words, `config.json` in the same folder, holds the settings:

```json
{ "rate": 2, "mode": "both" }
```

`rate` is a percentage: the share of the texts you write on your own — in ordinary conversation, not from
the `/lexicon` command — that should carry one saved word. At 2, roughly one reply in fifty uses a word
and the rest use none. The default is 2; it can be anything from 1 to 100.

`mode` is which replies should carry a saved word: `"chat"` (written, typed conversations only), `"voice"`
(spoken replies only), or `"both"` (every reply, the default). In a written reply the user sees the
spelling; in a spoken reply they hear it. A word is still used only in a text written in its own language,
exactly as saved, whichever mode applies.

The rate is a wish, not a duty, and 100 does not change that: a word still goes only into a reply where it
fits the meaning. A reply that has no room for one is written without it, and the word waits for the reply
it belongs to — padding every answer to meet the number would teach nothing and read as a tic.

To tell which mode a reply is in, use whatever the host gives you: a "voice" tag in your instructions or
system prompt, the agent you are running as, or the user's own words. When you cannot tell, treat the
reply as chat. If one agent handles chat and another handles voice for the same user and they should
behave differently, put a one-line `mode:` note in each agent's own rule — that beats the shared file.

The first time the skill is used and `config.json` is missing, ask the user once, in their language, two
things: how often saved words should appear (2 percent is the default) and in which mode — chat, voice, or
both (both is the default). If they don't name a number, use 2; if they don't name a mode, use both. Save
the answers and don't ask again. Keep the settings out of `words.json`: the widget reads that file and
expects words there, not settings.

## Making the rule stick

A skill is read when it is loaded, and a long conversation can drift away from it. A plugin puts the list
and the rule in front of the model on every request, so the words keep showing up without anyone
remembering to look.

**Offer the plugin as the last step of an install** — when the user installs this skill, or asks you to,
and when you see it used without one. Say in one or two lines what it buys (the words come back in every
reply, and the counts move), name the step for their agent, and let them choose. Never install it silently,
and never make the skill's use depend on it: without a plugin everything still works, the rule is just
re-read less often.

With [OpenCode](https://opencode.ai) the plugin is bundled in `plugin/opencode`. Copy it to
`~/.config/opencode/plugins/lexicon` and list it in `~/.config/opencode/opencode.json`:

```json
{
  "plugins": ["/home/me/.config/opencode/plugins/lexicon"]
}
```

Any other agent has no bundled plugin: read `plugin/opencode/index.js` and build the same thing its own
way. It reads `~/.lexicon/words.json` and `rate` and `mode` from `config.json` at each request, appends the words
with their `used` counts and the rule as system text, and writes nothing back. Use that agent's hook or
rules for a request — a `SessionStart` or `UserPromptSubmit` hook in `~/.claude/settings.json` for Claude
Code, rules or a hook for Cursor, an `AGENTS.md` for Codex, custom instructions for ChatGPT. If it has
nothing of the kind, fall back to the rule in its global instructions.

It reads both files fresh each time, so `/lexicon` commands and the home-screen widget stay the single
source of truth. Without the folder, or with an empty list, it stays silent. Nothing about the rule
changes: the plugin only makes sure it is in view.

## Commands

### `/lexicon <word>` — add a word

1. Normalize the word as described in Word form — lower case, single spaces, no punctuation around it —
   and keep the result exactly. Drop the markup people type around a word, such as `*` for emphasis or
   quotes.
2. If it is already in the file, say so and stop.
3. Append it with today's date and a `used` count of 0, and save.
4. Language check: if the word is not in the language the user normally writes to you, reply with its
   translation into the user's language (add a transliteration too when the script differs). Show the
   translation exactly once and stop — do not store it and never reuse it later. The word itself stays
   in the file in its normalized form, and is used only in texts written in its own language.

### `/lexicon` — write with my words

1. Read the current list.
2. If it is empty, say there are no saved words and explain `/lexicon <word>`.
3. Otherwise write a short text (a few sentences to a short paragraph) in the user's language, on a
   topic of your choosing, that uses two or three of the saved words that are in that same language and
   fit the topic naturally. Pick only words that genuinely belong there — never force one in. Use each
   word exactly as it was saved — never translate or transliterate it into the text. Skip words in other
   languages; they belong in texts written in those languages. The words should sit so naturally a reader
   barely notices them. Never list, bold, or explain the target words unless the user asks.
4. After writing, bump `used` by 1 for each word you actually used, and save.

### `/lexicon list`

Print the words as a plain list, newest first, with a count.

### `/lexicon remove <word>`

Normalize each word the same way before matching it, so `Word.` finds `word`. Remove and confirm. Accept
several words at once, space-separated.

### `/lexicon prune` — offer to drop old words

1. Read the current list.
2. Find words whose `added` date is more than 30 days ago.
3. If there are none, say the list is fresh.
4. Otherwise list those words with their dates and ask which to remove, or offer to remove all of them.
   Remove only the words the user confirms, then save.

### `/lexicon rate` — how often words appear

1. With no number, report the current rate in one line.
2. With a number, keep it between 1 and 100, write it to `config.json`, and confirm in one line.
3. If `config.json` is missing, the rate is 2.

### `/lexicon mode` — where words appear

1. With no argument, report the current mode in one line.
2. With `chat`, `voice`, or `both`, write it to `config.json` and confirm in one line.
3. If `config.json` is missing, the mode is `both`.

## Rules

- Only words the user adds go into the file. Never add words on your own.
- Keep the file where it is: the widget reads the same path.
- Never write tokens, personal notes or translations into the file; it holds words, dates and counts only.
- The translation is shown once at add time; it is never written to the file or used in generated text.
- A word is used only in a text written in the same language, exactly as saved — never translated or transliterated.
- Follow `rate` in ordinary replies: at 2, most replies carry no saved word at all. The `/lexicon` text is the exception — it always uses words. Even at 100 the rate stays a wish: a reply with no fitting word goes out without one.
- Follow `mode` as well as `rate`: in `chat` put a saved word only into written replies, in `voice` only into spoken replies, in `both` into either. When you cannot tell which mode a reply is in, treat it as chat.
- The rate counts texts, not words: in a reply that earns one, use one word, not several.
- Use a word only when it fits the context; leave the rest out. Rotate among words — prefer the one used least — rather than repeating the same few.
- Keep the list bounded: once it grows long, offer `/lexicon prune` so words older than 30 days can be dropped. Never remove a word the user hasn't confirmed.
- When writing text, use the words for meaning, not as a quiz — the user should meet them, not be tested on them.
- If replies in a long chat keep drifting from the rule, offer the plugin under "Making the rule stick" once — for OpenCode it is bundled, for another agent it is built the same way.
