# Pocket Counsel

A private, voice-enabled "all-around lawyer" chat for personal use. It defaults to Manitoba and federal Canadian law, and covers other provinces or US law when you ask.

**Live page:** https://claude.ai/artifact/EazCvBf3gVEx129AJVT8N5 (private to the owner)

## How it runs

`pocket-counsel.html` is published as a claude.ai Artifact. It uses three Artifact runtime capabilities, so it needs no API key and runs on the owner's own Claude account:

| Capability | Used for |
|---|---|
| `sample` (with `images: true`) | Asking Claude (most capable tier), including photos of documents |
| `dictation` | Speaking questions (Chromium browsers and the Claude desktop app only) |
| `tts` | Reading replies aloud (falls back to the browser's speech voice where available) |

Opened outside claude.ai, the page loads but can't reach Claude.

## What the assistant is told

The full instructions are the `RULES` constant in `pocket-counsel.html`. In short:

- Act like a careful general-practice lawyer and cover every area of law equally.
- Ask up to 4 follow-up questions about missing facts before advising.
- Never invent statutes, cases, deadlines or URLs. Say "I cannot confirm this" when something can't be verified.
- Flag high-stakes matters and point to Legal Aid Manitoba, a union rep, the right tribunal, or a lawyer.
- End each answer with the laws it relied on. The page turns each one into a CanLII (Canada) or CourtListener (US) search link so you can check it.

Claude can't browse the web from this page, so the sources come from its own knowledge. Always check them with the links.

## Updating

Edit `pocket-counsel.html`, then republish it to the same Artifact URL with the capabilities above.
