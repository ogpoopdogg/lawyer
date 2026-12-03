# Pocket Counsel

A private, voice-enabled "all-around lawyer" chat for personal use. It defaults to Manitoba and federal Canadian law, and covers other provinces or US law when you ask.

**Live page:** https://claude.ai/artifact/EazCvBf3gVEx129AJVT8N5 (private to the owner)

## What it looks like

You open the page at a law-office door (first visit only; one tap opens it). Inside is an illustrated office with an animated lawyer whose desk nameplate reads `PoopDogg`. The lawyer listens while you type or speak, writes on a legal pad while Claude works, and keeps writing while the answer streams in. Replies are text only (no spoken voice). The animations never hold up typing or answers.

- **Fast / Thorough** switch: Fast uses Claude's default tier at low effort for quick questions. Thorough uses the most capable tier for serious matters.
- **Case file** panel: the key facts, dates and open questions collected so far.
- **Also ask Gemini or ChatGPT** (under the message box): works like Garage's Ask AI, with no API keys. It turns your typed question (or, if the box is empty, your last question) into a full lawyer-style prompt with the jurisdiction, the case file facts, the recent conversation (so the other AI can check Pocket Counsel's answer), up to about 12k characters of your text documents, and the same accuracy rules. One tap copies it and opens gemini.google.com or chatgpt.com in a new tab; you paste it there. Neither site reliably fills its box from a link for this much text, so it's pasted. **See prompt** shows exactly what gets copied, and appears automatically if copying fails. Claude stays the built-in answerer.
- **Documents:** attach many files at once, or a whole folder (PDF, Word .docx, text, email, CSV, photos). Files are read on the device: PDF text via pdf.js, Word via mammoth (both loaded from jsDelivr only when needed). Up to about 110k characters of text go with every message; above that, Claude gets an index plus `search_documents` and `read_document` tools and looks things up itself. Photos and scanned PDF pages (up to 10 pages each) are sent as images, as many per message as Claude allows; the rest wait for the next message.
- Type or talk: the text box always works; the mic button appears where voice input is available.

## How it runs

`pocket-counsel.html` is published as a claude.ai Artifact. It uses two Artifact runtime capabilities, so it needs no API key and runs on the owner's own Claude account:

| Capability | Used for |
|---|---|
| `sample` (with `images: true`) | Asking Claude (most capable tier), including photos of documents |
| `dictation` | Speaking questions (Chromium browsers and the Claude desktop app only) |

Opened outside claude.ai, the page loads but can't reach Claude.

## What the assistant is told

The full instructions are the `RULES` constant in `pocket-counsel.html`. In short:

- Act like a careful general-practice lawyer and cover every area of law equally.
- Ask up to 4 follow-up questions about missing facts before advising.
- Never invent statutes, cases, deadlines or URLs. Say "I cannot confirm this" when something can't be verified.
- Flag time-sensitive deadlines, but never tell the client to go find a lawyer unless asked.
- Never send the client off to look up the law: state the rule, act and section itself. Only ask about the client's own facts.
- End each answer with the laws it relied on, as optional CanLII (Canada) or CourtListener (US) search links.

Claude can't browse the web from this page (the Artifact platform blocks it), so answers come from Claude's own legal knowledge and note when a figure may have changed.

## Updating

Edit `pocket-counsel.html`, then republish it to the same Artifact URL with the capabilities above.
