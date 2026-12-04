---
name: analyze-task
description: Break down tasks by identifying goal, affected areas, risks, and docs. Use when starting a new task or planning work.
---

# Analyze Task

For product discovery, design alternatives or a substantial change, use the `pi-design` skill in the project's `.agents/skills/` directory.

**Checklist:**

1. Identify goal
2. Identify affected areas
3. Identify risks
4. Identify docs to read/update
5. Propose smallest safe path
6. For unfamiliar APIs or libraries, use the project's `research-before-code` skill when it is installed. Otherwise check the official documentation for the version in use before coding.
7. For non-trivial work → short ordered plan (Superpowers-style); note verify steps
8. Prefer Ponytail ladder: reuse / stdlib / existing deps before new code
