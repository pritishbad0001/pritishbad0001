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
  between sessions. The file does not exist until the first save, which creates
  it. If a save fails, write the fact in this file (`CLAUDE.md`) instead. Never
  store secrets in either file.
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

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
