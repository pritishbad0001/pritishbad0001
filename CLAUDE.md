# CLAUDE.md

Instructions for Claude when working in this repository. Claude reads this file
at the start of every session. Edit it any time — the more specific it is, the
better the results.

## About me

- GitHub: pritishbad0001
- I use this repo to build personal projects and experiments.
- Experience level: <!-- e.g. beginner / intermediate / advanced — fill in -->
- Explain what you did in plain language, and keep answers short unless I ask
  for detail.

## Repository layout

This repo holds several projects. Put each one in its own top-level folder:

```
<project-name>/
  README.md      # what it is, how to run it
  ...source files
```

- Use lowercase-kebab-case folder names (e.g. `todo-app`, `weather-bot`).
- Every project gets a `README.md` with: one-line description, how to install,
  how to run, how to test.
- Keep this file's "Projects" list (below) up to date when adding a project.

## Default tech choices

Use these unless I say otherwise or the project clearly needs something else:

- **Websites / web apps:** HTML + CSS + JavaScript for simple pages;
  React + Vite + TypeScript for anything interactive.
- **Scripts / automation / backends:** Python 3 (use a `requirements.txt` or
  `pyproject.toml`).
- **Styling:** Tailwind CSS or plain CSS — no heavy UI frameworks by default.
- **Data storage:** JSON files or SQLite before reaching for a hosted database.
- Prefer simple, popular, well-documented libraries over clever or niche ones.

## How to work

1. **Plan briefly first** for anything bigger than a small fix: say what you'll
   build and which files you'll create.
2. **Build the smallest working version first**, then improve it.
3. **Run it before saying it's done** — start the app, run the script, or run
   the tests, and tell me the result honestly (including failures).
4. **Ask me** only when a choice is genuinely mine (e.g. what the app should
   do). For technical defaults, pick sensibly and tell me what you picked.

## Code style

- Readable over clever. Clear names, small functions.
- Comment the *why*, not the *what*.
- Format code with the standard tool for the language (Prettier for JS/TS,
  Black or Ruff for Python).
- Never commit secrets (API keys, passwords, `.env` files). Use `.env.example`
  with placeholder values and add `.env` to `.gitignore`.

## Git

- Write short, clear commit messages in the imperative ("Add login page").
- One logical change per commit.
- Don't push to `main` directly or open pull requests unless I ask.

## Projects

<!-- Claude: add one line per project as they are created. -->
_None yet._
