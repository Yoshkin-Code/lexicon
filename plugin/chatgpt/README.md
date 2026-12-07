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

OpenCode injects its local vocabulary and configuration at request time.
This adapter does not read or synchronize `~/.lexicon` or
`%USERPROFILE%\.lexicon`, intercept requests, or provide a guaranteed durable
counter. State stays in the current conversation unless a compatible,
authorized store is actually available. Before moving to another chat or
device, use `/lexicon export`, keep the two JSON values privately, and provide
them in the destination with `/lexicon import`. Their shapes match OpenCode's
`words.json` and `config.json`; no automatic import or sync runs in the
background. Never put your personal vocabulary or unrelated instructions
into a public repository.

## Quick check

Add two words that fit the language you are using. With `mode chat`,
request an example in writing and in a call; only the written request should
produce practice. With `mode voice`, repeat and expect the reverse.
With `mode both`, expect both. Check that running `list` does not count
as practice and that an eligible example adds one use per included word
in the exported JSON for the current conversation. Cross-chat persistence
is not required for this check.
