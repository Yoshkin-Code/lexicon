# Lexicon for ChatGPT

This is an instructions-based adapter, not an installable ChatGPT plugin.
It mirrors Lexicon's commands and the OpenCode plugin's reply-time mode
and rate rules where the current ChatGPT surface supports them.

## Setup

1. Copy [INSTRUCTIONS.md](INSTRUCTIONS.md) into the instructions for the
   ChatGPT configuration you want to use: a Custom GPT, a project, or your
   assistant's custom instructions where supported. Preserve unrelated rules.
2. In that same configuration, add a word with `/lexicon serendipity` or
   say “Add serendipity to Lexicon.”
3. Use `/lexicon mode chat`, `/lexicon mode voice`, or
   `/lexicon mode both` to choose where practice appears. Default: `both`.
   Use `/lexicon rate 5` for an approximate 5% rate in ordinary eligible
   replies; default: 2%.

Voice practice requires the voice surface to receive those instructions and
the vocabulary state. Setting instructions in one configuration does not
install them on all other chats and assistants.

## Storage and portability

The ChatGPT adapter supports a shared Space Page named `lexicon.json` in a Space named `Lexicon`. Create it during explicit setup with one editable fenced JSON block:

```json
{"version":1,"words":[],"config":{"rate":2,"mode":"both"}}
```

The account's authorized Page tools read and update that same block, so compatible chats on different devices share words and settings. If migrating an existing local dictionary, copy only the words and rate/mode with the user's authorization. No automatic synchronization with OpenCode, Claude or widgets occurs. Use export/import to transfer snapshots explicitly. Tool access and instruction availability depend on the chat or voice surface. Do not publish private Page identifiers, vocabulary or account details.

When setting up this adapter, enable its instructions in the configuration used on both devices. A missing Space tool means practice is skipped and explicit storage commands report the issue.

## Quick check

Add two words that fit the language you are using. With `mode chat`,
request an example in writing and in a call; only the written request should
produce practice. With `mode voice`, repeat and expect the reverse.
With `mode both`, expect both. Check that running `list` does not count
as practice and that an eligible example adds one use per included word
in the exported JSON for the current conversation. For Space mode, also check that the same Page and counts are visible from a second compatible chat.
