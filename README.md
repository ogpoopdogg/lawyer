# Pocket Counsel

A private "all-around lawyer" page for personal use. It works like Garage's **Ask AI**: you type your legal question, tap **Gemini**, **Claude** or **ChatGPT**, and it turns the question into a full lawyer brief, copies it, and opens that AI in a new tab. You paste it there. No API keys, no cost. It defaults to Manitoba and federal Canadian law, and covers other provinces or US law when you pick them.

**Live:** `https://app.eandccourier.ca/lawyer/` (GitHub Pages, once turned on; see below), and the claude.ai Artifact https://claude.ai/artifact/EazCvBf3gVEx129AJVT8N5 (private to the owner).

## What it looks like

A law-office door on the first visit (one tap opens it), then an illustrated office with the lawyer at his desk (nameplate `PoopDogg`). Under it:

- **The question box**, with a mic button where the browser supports voice input (claude.ai dictation inside the Artifact; the browser's own speech recognition elsewhere, e.g. Chrome). The phone keyboard's mic always works too.
- **Attach files / Attach a folder**: PDF, Word .docx, text, email, CSV and photos, read on the device (PDF via pdf.js, Word via mammoth, loaded from jsDelivr only when needed). Up to about 40,000 characters of document text go into the brief; photos are listed by name for you to upload to the AI if it asks.
- **Case file (sent every time)**: facts that stay the same for your matter, saved on this device and added to every brief.
- **Gemini · Claude · ChatGPT**: copies the brief and opens `gemini.google.com/app`, `claude.ai/new` or `chatgpt.com`. None of them reliably takes this much text from a link, so you paste it. The last one used is highlighted.
- **See what gets sent**: the exact brief and its length. It opens on its own if the copy fails, so you can copy it by hand.
- **New case**: tap twice to clear the question, case file and documents.

Everything stays on the device (localStorage) until you paste it somewhere.

## The lawyer brief

Built by `brief()` in `pocket-counsel.html`. It tells the AI to act as your own senior lawyer in a private consultation and:

- ask up to 5 questions about your facts first if something material is missing;
- answer like an opinion letter: deadlines first, short answer, the law (statute, section, cases, named precisely), analysis against your facts including the other side's best arguments, options with pros, cons, cost and timeline, a recommendation, exact next steps, and an offer to draft letters or filings;
- state the law itself, never send you off to look it up or to see a lawyer or Legal Aid, and skip disclaimers;
- never invent laws, cases, deadlines, forms or fees; check current wording on CanLII or the official site when it can search the web; say "I cannot confirm this" when unsure; flag figures that may have changed; and list every law and case relied on.

## Hosting at app.eandccourier.ca/lawyer/

`app.eandccourier.ca` is the custom domain of the `ogpoopdogg.github.io` site, so any repository with GitHub Pages turned on is served at `app.eandccourier.ca/<repo>/` (Garage is `/garage/`). For this repo:

1. **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
2. After a minute or two, `https://app.eandccourier.ca/lawyer/` opens `index.html`, which forwards to `pocket-counsel.html`.

## Updating

Edit `pocket-counsel.html` and merge to `main` (Pages redeploys on its own). To update the Artifact too, republish the same file to its URL with the `dictation` capability.
