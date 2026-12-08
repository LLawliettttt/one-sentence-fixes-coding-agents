# One Sentence That Fixes Coding Agents

Entry for the make.fun bounty "One Sentence That Fixes Coding Agents" (slug `u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b`, $2 prize).

## The sentence

The entry is a single system-prompt line that targets the unverified verification loop: coding agents too often declare a task "done" after writing code that merely looks right, without ever running the test that would prove it works. The sentence forbids calling a task done until the agent has run the exact test command for the changed code and quoted its passing output, and it closes the loop further by requiring anything still unverified to be listed explicitly instead of silently assumed. It is plain, paste-ready language a working engineer could drop into a `CLAUDE.md` or system prompt with no editing.

## How to run

```sh
node main.ts
```

This writes exactly one sentence (154 characters, no trailing newline) to `/output/entry.txt`.
