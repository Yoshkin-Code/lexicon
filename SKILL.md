---
name: lexicon
description: >
  Personal vocabulary coach. Add words with "/lexicon <word>" — it saves the word and, when the
  word is not in your usual language, shows its translation (shown once, never stored). Run
  "/lexicon" without arguments to write a short text that weaves your saved words in naturally.
  Use "/lexicon list" to view, "/lexicon remove <word>" to drop words you have learned, and
  "/lexicon prune" to offer to drop words older than a month.
---

# Lexicon

A personal vocabulary that grows as you meet new words, and a writer that makes you meet them again.

## Storage

Words live in one JSON file: `~/.config/opencode/lexicon/words.json`. Create it (and its folder) if it is missing. Keep it valid JSON. Each entry is an object:

```json
{ "word": "example", "added": "2026-12-06" }
```

The `added` date records when each word was saved. It's used to spot words the user has long since learned, so they can be offered for removal and the list stays short enough to scan quickly.

The file is the single source of truth for what the user is learning. Read it fresh before acting, and write it back after every change. When the list is long, keep only the words you actually use in your reply — never paste the whole list into an answer.

## Commands

### `/lexicon <word>` — add a word

1. Trim the word but keep the exact form the user gave.
2. If it is already in the file, say so and stop.
3. Append it with today's date and save.
4. Language check: if the word is not in the language the user normally writes to you, reply with its translation into the user's language (add a transliteration too when the script differs). Show the translation exactly once and stop — do not store it and never reuse it later. The word itself stays in the file exactly as typed, and is used only in texts written in its own language.

### `/lexicon` — write with my words

1. Read the current list.
2. If it is empty, say there are no saved words and explain `/lexicon <word>`.
3. Otherwise write a short text (a few sentences to a short paragraph) in the user's language, on a topic of your choosing, that uses two or three of the saved words that are in that same language and fit the topic naturally. Pick only words that genuinely belong there — never force one in. Use each word exactly as it was saved — never translate or transliterate it into the text. Skip words in other languages; they belong in texts written in those languages. The words should sit so naturally a reader barely notices them — roughly one or two percent of the words. Never list, bold, or explain the target words unless the user asks.

### `/lexicon list`

Print the words as a plain list, newest first, with a count.

### `/lexicon remove <word>`

Remove the word and confirm. Accept several words at once, space-separated.

### `/lexicon prune` — offer to drop old words

1. Read the list.
2. Find words whose `added` date is more than 30 days ago.
3. If there are none, say the list is fresh.
4. Otherwise list those words with their dates and ask which to remove, or offer to remove all of them. Remove only the words the user confirms, then save.

## Rules

- Only words the user adds go into the file. Never add words on your own.
- The translation is shown once at add time; it is never written to the file or used in generated text.
- A word is used only in a text written in the same language, exactly as saved — never translated or transliterated.
- Use a word only when it fits the context; leave the rest out. Don't work the words into every answer — keep it occasional, and rotate among different words rather than repeating the same few.
- Keep the list bounded: once it grows long, offer `/lexicon prune` so words older than 30 days can be dropped. Never remove a word the user hasn't confirmed.
- When writing text, use the words for meaning, not as a quiz — the user should meet them, not be tested on them.
