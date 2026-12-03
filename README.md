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

## Phone and computer layouts

- **Phone:** the title and Sign out on one line, the province picker and New case under it, a short office band, then the workspace. The three AI buttons stay docked at the bottom of the screen, and the office folds away while you type so the keyboard leaves room.
- **Computer:** the office fills the left side. On a wide screen the right side has two columns: the question, attachments and AI buttons on the left, and the case file and the live brief (what gets sent) open on the right.

## Sign-in

Pocket Counsel is behind the same E&C sign-in as the time clock and Garage. It loads the time clock's shared code (`../timeclock/tc-core.js`, served next to this page) for the Firebase project and accounts, so anyone already signed in to another staff tool is signed in here too. It lets in the time clock admins, accounts marked staff (`staff/{uid}` true), and time clock employees who aren't removed (`timeclock/employees/{ek}`). Other accounts see "Staff only". Failed and refused sign-ins go to the E&C security log as app `lawyer`. With no signal, someone let in before on that device gets in.

The sign-in hides the app. It isn't a lock on the code, which is public in this repository, and nothing typed into Pocket Counsel is stored on a server. Inside the private claude.ai Artifact there's no E&C sign-in to reach, so it opens straight away there.

## Install as an app

`pocket-counsel.webmanifest`, the icons (`icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`) and `sw.js` make it installable. An **Install** button shows when the browser offers it (Chrome, Edge, Android), and on iPhone or iPad it explains Share, then Add to Home Screen. The service worker keeps a copy on the device so it opens with no signal, and fetches the newest version in the background.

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
