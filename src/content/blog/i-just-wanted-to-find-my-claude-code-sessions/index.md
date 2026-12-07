---
title: "How a Lost Claude Code Session Became Threadbase"
description: "A short note on the first article of The Threadbase Engineering Series, and why I wrote it from the commit history. The full article is on threadbase.sh."
pubDate: 2026-12-06
draft: false
tags:
  - threadbase
  - claude-code
  - side-projects
  - developer-tools
cta:
  text: "The full article, with the dates, the detours and what Threadbase is today, is on threadbase.sh."
  label: "Read part 01 on threadbase.sh"
  href: "https://threadbase.sh/blog/i-just-wanted-to-find-my-claude-code-sessions"
---

I've published the first part of The Threadbase Engineering Series on threadbase.sh: [I Just Wanted to Find My Claude Code Sessions. Somehow, I Built Threadbase.](https://threadbase.sh/blog/i-just-wanted-to-find-my-claude-code-sessions)
It lives there because it's Threadbase's story. This note is about why I wanted to write it down.

The problem was small and specific. I ran ten to fifteen Claude Code sessions at once, and the one holding the fix I needed was always somewhere I couldn't find. I hadn't lost code. I'd lost the path to it.

I wrote the article from the commit history rather than from memory, because memory tidies things up. The history doesn't: a one-prompt Electron app with "feat: iinit" as its first commit, an SSH-and-tmux setup for the train, four clients copy-pasting the same components, and a Go server replaced by a TypeScript one within a week.

What matters to me as an engineer is how little of it was planned. Each version answered the problem in front of me, and the product only took shape after I'd built the same history browser four times. Once the core worked, the UI became an implementation detail.

The next three parts cover how Threadbase is put together, what was hard, and how I use it day to day. They'll be on threadbase.sh too.
