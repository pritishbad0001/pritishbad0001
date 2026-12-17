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

0. **For any non-trivial task** (building, writing documents, research,
   multi-step work), before anything else: (a) run the `prompt-engineer`
   skill to refine my request into a better prompt, asking me questions only
   if the answer would change the result, then (b) check which plugins,
   connectors or skills could help and use them, then (c) do the task.
   **Skip this** for quick questions and one-line fixes, and say you skipped
   it. If I name a tool, use it.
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

## Installed tools

### Skills (`.claude/skills/`)

Copied from [anthropics/skills](https://github.com/anthropics/skills)
(Apache 2.0, see each folder's `LICENSE.txt`). Use them when the task fits:

- `frontend-design` — distinctive, polished UI design for websites and apps
- `webapp-testing` — test local web apps with Playwright (screenshots, logs)
- `mcp-builder` — build new MCP servers in Python or TypeScript
- `algorithmic-art` — generative art with p5.js
- `theme-factory` — ready-made color and font themes for pages and slides

To update them, copy the newer folder from that repo over the old one.

### MCP servers (`.mcp.json`)

From [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers).
None need API keys.

- `memory` — a knowledge graph stored in `.claude/memory.jsonl`. Save lasting
  facts about me and my projects here, and commit the file so it carries over
  between sessions. Never store secrets in it.
- `sequential-thinking` — step-by-step planning for harder problems
- `fetch` — read web pages as text

### References (read when useful, not installed)

- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
  — Claude Code commands, hooks and workflows from other users
- [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks)
  — recipes for projects that call the Claude API
- [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x)
  — project ideas and step-by-step build guides

## Projects

<!-- Claude: add one line per project as they are created. -->
- `portfolio/`: personal portfolio website (plain HTML/CSS/JS). Text lives in `portfolio/content.js`.
