// Injects the lexicon list and its rule into every model request, so the words are always in view —
// even in a long session, a long chat, or a tucked-away skill.
//
// Install: copy this folder to ~/.config/opencode/plugins/lexicon and list it in
// ~/.config/opencode/opencode.json under "plugins".
import { Plugin } from "@opencode/plugin"
import { readFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"

const folder = join(homedir(), ".lexicon")

function readJson(name, fallback) {
  try {
    return JSON.parse(readFileSync(join(folder, name), "utf8"))
  } catch {
    return fallback
  }
}

function note() {
  const words = readJson("words.json", [])
  if (!Array.isArray(words) || words.length === 0) return undefined
  const config = readJson("config.json", {})
  const rate = config.rate ?? 2
  const mode = config.mode ?? "both"
  const modeText =
    mode === "chat" ? "written replies only" : mode === "voice" ? "spoken replies only" : "any reply"
  const list = words.map((word) => `${word.word} (used ${word.used ?? 0})`).join(", ")
  return [
    `Lexicon — the user is learning these words, saved in ${join(folder, "words.json")}:`,
    list,
    `Rate: ${rate}% of your own texts should carry one saved word, and only where it fits naturally —`,
    "once, not several, and only in a text of the word's own language, exactly as saved.",
    `Mode: ${mode} — apply the words to ${modeText}. When you cannot tell whether a reply is chat or voice, treat it as chat.`,
    "Before you send, scan the text you are about to send for these words (used, quoted, named or inflected):",
    "for each one that appears, raise its used count by 1 in the words file and save it.",
  ].join(" ")
}

export default Plugin.define({
  id: "lexicon",
  async setup(ctx) {
    const kinds = ["context", "generate", "compaction", "title"]
    await Promise.all(
      kinds.map((kind) =>
        ctx.session.hook(kind, (event) => {
          const text = note()
          if (text) event.system.push({ type: "text", text })
        }),
      ),
    )
  },
})
