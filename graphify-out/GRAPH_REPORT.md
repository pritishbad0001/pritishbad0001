# Graph Report - pritishbad0001  (2026-12-17)

## Corpus Check
- Corpus is ~37,356 words - fits in a single context window. You may not need a graph.

## Summary
- 148 nodes · 200 edges · 9 communities (7 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- MCP Connection Client
- MCP Evaluation Harness
- GitHub Pages Workflow
- Generative Art Template
- Project Config and Rules
- Server Launcher Script
- Pages Deploy Job

## God Nodes (most connected - your core abstractions)
1. `MCPConnection` - 13 edges
2. `agent_loop()` - 9 edges
3. `create_connection()` - 8 edges
4. `evaluate_single_task()` - 8 edges
5. `run_evaluation()` - 8 edges
6. `main()` - 7 edges
7. `MCPConnectionStdio` - 6 edges
8. `MCPConnectionSSE` - 6 edges
9. `MCPConnectionHTTP` - 6 edges
10. `parse_evaluation_file()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `main()` --calls--> `create_connection()`  [EXTRACTED]
  .claude/skills/mcp-builder/scripts/evaluation.py → .claude/skills/mcp-builder/scripts/connections.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Portfolio site files** — portfolio_index, portfolio_content, portfolio_main, portfolio_styles [EXTRACTED 1.00]

## Communities (9 total, 2 thin omitted)

### Community 0 - "MCP Connection Client"
Cohesion: 0.09
Nodes (5): create_connection(), MCPConnection, MCPConnectionHTTP, MCPConnectionSSE, MCPConnectionStdio

### Community 1 - "MCP Evaluation Harness"
Cohesion: 0.17
Nodes (5): agent_loop(), evaluate_single_task(), extract_xml_content(), parse_evaluation_file(), run_evaluation()

### Community 2 - "GitHub Pages Workflow"
Cohesion: 0.12
Nodes (16): GitHub Pages deploy, concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch (+8 more)

### Community 3 - "Generative Art Template"
Cohesion: 0.11
Nodes (5): Entity, initializeSeed(), params, regenerate(), setup()

### Community 4 - "Project Config and Rules"
Cohesion: 0.12
Nodes (14): MEMORY_FILE_PATH, npx, uvx, fetch, memory, sequential-thinking, mcp-server-fetch, @modelcontextprotocol/server-memory (+6 more)

### Community 5 - "Server Launcher Script"
Cohesion: 0.21
Nodes (5): main(), parse_env_vars(), parse_headers(), is_server_ready(), main()

### Community 6 - "Pages Deploy Job"
Cohesion: 0.18
Nodes (11): environment, runs-on, steps, name, url, jobs, deploy, id (+3 more)

## Knowledge Gaps
- **10 isolated node(s):** `@modelcontextprotocol/server-memory`, `MEMORY_FILE_PATH`, `@modelcontextprotocol/server-sequential-thinking`, `uvx`, `mcp-server-fetch` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 74 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `portfolio project` connect `GitHub Pages Workflow` to `Project Config and Rules`?**
  _High betweenness centrality (0.266) - this node is a cross-community bridge._
- **What connects `@modelcontextprotocol/server-memory`, `MEMORY_FILE_PATH`, `@modelcontextprotocol/server-sequential-thinking` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MCP Connection Client` be split into smaller, more focused modules?**
  _Cohesion score 0.09032258064516129 - nodes in this community are weakly interconnected._
- **Why does `MCPConnection` connect `MCP Connection Client` to `MCP Tool Calls`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `GitHub Pages Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `Pages Deploy Job` to `GitHub Pages Workflow`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `Generative Art Template` be split into smaller, more focused modules?**
  _Cohesion score 0.11052631578947368 - nodes in this community are weakly interconnected._