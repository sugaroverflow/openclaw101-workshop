---
theme: default
title: OpenClaw 101 — Campaign Lab
info: |
  OpenClaw 101 for Campaign Lab
  Sunday, May 24 · Newspeak House
  Agents, Skills, Factories, and the Future of AI Workflows
class: text-left
colorSchema: dark
fonts:
  sans: Outfit
  mono: Fira Code
  webfonts:
    - Bricolage Grotesque
  provider: google
drawings:
  persist: false
transition: slide-left
mdc: true
css: unocss
themeConfig:
  primary: '#56d4dd'
---

---
layout: default
class: title-slide
---

<div class="title-grid">

<div class="title-copy">

# OpenClaw 101

<div class="cover-subtitle">for Campaign Lab</div>

<div class="cover-meta">
  <div class="cover-date">
    <span class="cover-date-month">May</span>
    <span class="cover-date-num">24</span>
  </div>
  <div class="cover-details">
    <div>Sunday, May 24</div>
    <div class="cover-venue">Newspeak House</div>
  </div>
</div>

</div>

<div class="title-mascot">
  <img src="./assets/openclaw-mascot.png" alt="OpenClaw mascot — Campaign Lab crab" class="cover-mascot" />
</div>

</div>

<!--
Hi everyone — OpenClaw 101 for Campaign Lab.

I'm Fatima, sugaroverflow online. I've been running ClawClub and ClawCon London, and this space moves fast.

Not a coding bootcamp. I'm not going to turn anyone into an AI engineer in 25 minutes.

Enough language and examples that when someone says agents, skills, workflows, or factories, it makes sense — not startup pitch deck bingo.

Then we hack — build or sketch one small thing that might actually help you.
-->

---
layout: center
class: text-center
---

<div class="slide-stack max-w-3xl mx-auto">

# What this is

A quick orientation to the agent landscape — not a coding bootcamp.

<div v-click class="text-xl opacity-90 leading-relaxed">

You'll leave knowing what's out there, what the words mean, and where you might start.

</div>

</div>

<!--
When a space moves this fast, it's easy to feel fully in or completely out. You're not.

You don't need every framework name — just enough to look at a tool and say: persistent assistant, browser experiment, probably overkill, might help me next week.
-->

---
layout: center
class: text-center
---

<div class="slide-stack max-w-2xl mx-auto">

# Why we're here

<v-clicks>

- Get oriented in a fast-moving space
- Learn the vocabulary — agents, skills, factories
- See what people are actually building
- Leave with something you could try this week

</v-clicks>

</div>

<!--
Two parts: survey the tech and the words, then time to hack.

Wire up OpenClaw, sketch a workflow, build a briefing bot, ask us which tool fits. Everyone leaves with a practical next step.
-->

---
layout: quote
---

> Agents are less about magic intelligence and more about **workflows, orchestration, memory, and operational systems**.

<!--
Hype: the computer is alive, it can do everything.

Useful: agents connect models to tools, memory, instructions, channels, workflows.

The question isn't "is the model smart?" — it's "what system have you put around it?" What does it know, what can it access, what is it allowed to do, where does a human review it?

-->

---
layout: quote
---

> The important shift is from AI that **answers questions** → AI that **participates in systems**.

<!--
We're used to AI in a tab — ask, get an answer, take it somewhere else.

Agent systems participate in the flow of work: channels, documents, Telegram groups, campaign spreadsheets.

For organisers that's the point — coordination, memory, noticing what changed, following up.
-->

---
layout: section
---

# Opening

---
layout: quote
---

> Most AI tools today answer questions. Agent systems try to **do things**.

<!--
We met AI through chatbots — write this email, summarise this article. Useful.

Now: what happens when it can use tools? Look things up, read files, send messages, monitor a channel, remember context? That's agents.
-->

---
layout: two-cols
---

# Agents *Do* Things

<v-clicks>

- Book meetings
- Monitor inboxes
- Summarize communities
- Run research tasks
- Interact in Discord / Telegram / Slack
- Handle repetitive operational work
- Coordinate tasks across tools

</v-clicks>

::right::

<div class="col-callout">

<div v-click class="callout-box teal">

### Part of a broader shift

- From clicking buttons → expressing intent
- From software you operate → software that operates on your behalf

</div>

<div v-click class="callout-note">

Static software → systems that **participate** in the work. Your inbox, your channel, your campaign.

</div>

</div>

<!--
Council website every morning — anything relevant changed?

Volunteer channel — collect unanswered questions.

Consultation doc → plain-English briefing.

Event logistics: FAQs, reminders, post-event summary.

None of these need a giant superintelligence. Small operational helpers. Software used to be something you operated; now it can operate on your behalf, within limits you set.
-->

---
layout: section
---

# State of the technology

---

# Why Are Agents Suddenly Everywhere?

<div class="slide-lede">Three things changed recently.</div>

<div class="grid grid-cols-3 grid-cards text-center">
  <div v-click class="accent-card">
    <div class="num">1</div>
    Models got dramatically better
  </div>
  <div v-click class="accent-card">
    <div class="num">2</div>
    Tool use became reliable enough
  </div>
  <div v-click class="accent-card">
    <div class="num">3</div>
    Open-source infrastructure matured
  </div>
</div>

<!--
Not one breakthrough — three things got good enough at once: better models, reliable-enough tool use, and mature open-source infrastructure. Then everyone says "agent" in meetings.
-->

---
layout: two-cols
---

## 1. Models Got Better

Modern models can:

<v-clicks>

- Reason through multi-step problems
- Hold long context — whole documents, weeks of chat
- Use tools and APIs
- Work across files, browsers, channels

</v-clicks>

::right::

<div class="col-callout">

<div v-click class="callout-box teal">

<div class="callout-label">In the wild</div>

<div class="model-grid">

<ToolLink href="https://openai.com" name="GPT-4o"><logos-openai-icon /></ToolLink>
<ToolLink href="https://anthropic.com" name="Claude"><logos-anthropic /></ToolLink>
<ToolLink href="https://gemini.google.com" name="Gemini"><logos-google /></ToolLink>
<ToolLink href="https://www.deepseek.com" name="DeepSeek"><simple-icons-deepseek /></ToolLink>
<ToolLink href="https://qwen.ai" name="Qwen"><simple-icons-qwen /></ToolLink>
<ToolLink href="https://kimi.moonshot.cn" name="Kimi"><span class="text-lg">🌙</span></ToolLink>

</div>

</div>

</div>

<!--
Don't memorise model names. The point: many capable models now, not just one — cheaper, open-weight, long-context, different strengths.

For agents the model is the brain-ish part. Without tools and context it's still mostly a chatbot.
-->

---
layout: two-cols
---

## 2. Tool Use Got Reliable

Models can now:

<v-clicks>

- Search the web and read documents
- Read and write files
- Call APIs and external tools
- Execute code
- Keep memory across sessions

</v-clicks>

::right::

<div class="col-callout">

<div v-click class="callout-box">

This created the **"agent" explosion**.

</div>

</div>

<!--
Tool use is the unlock — search, read PDFs, call APIs, send messages. Also where risk enters: what can it access, what can it change, who approves?
-->

---

## 3. Open-Source Infrastructure Matured

<div class="tool-grid compact">

<v-clicks>

<ToolLink href="https://openclaw.ai" name="OpenClaw"><img src="./assets/openclaw-mascot.png" alt="" /></ToolLink>
<ToolLink href="https://hermes-agent.nousresearch.com" name="Hermes"><span class="text-lg font-bold text-teal">H</span></ToolLink>
<ToolLink href="https://nanoclaw.dev" name="NanoClaw"><img src="./assets/openclaw-mascot.png" alt="" style="opacity:0.7;height:1.25em" /></ToolLink>
<ToolLink href="https://kimi.moonshot.cn" name="Kimi Agent"><span class="text-lg">🌙</span></ToolLink>

</v-clicks>

</div>

<div v-click class="mt-8 opacity-90">

You can build operational AI without a massive infrastructure team.

</div>

<!--
Not every tool here is perfect — some are fiddly, held together with string and optimism. But people can build small operational AI without being inside a giant tech company. That matters for campaigns and communities.
-->

---

# How people measure agents

<v-clicks>

- **SWE-Bench** — can it write and fix real code?
- **OSWorld / WebArena** — can it use a computer or browse the web?
- **GAIA** — multi-step reasoning with tools

</v-clicks>

<div v-click class="callout-note mt-6">

These benchmarks exist. Most useful systems are still judged by whether the workflow actually works.

</div>

<!--
Benchmark vocab if you hear these names: SWE-Bench (code), OSWorld/WebArena (computer use), GAIA (multi-step tools).

Our benchmark is simpler: does the workflow actually help anyone do their job?
-->

---
layout: quote
---

> Benchmarks matter less than **workflows**.

<!--
A high benchmark score doesn't mean an agent understands your campaign, your norms, or your risk tolerance. Workflow design is where the value lives.
-->

---
layout: quote
---

> A mediocre model with good orchestration often beats a brilliant model with poor context and tooling.

<!--
People obsess over which model is best. Often the bigger difference is the system around it — clear job, right tools, human in the loop.
-->

---
layout: section
---

# What is OpenClaw?



---
layout: quote
---

> OpenClaw is an **open-source operational AI assistant platform**.

<!--
OpenClaw isn't just a chatbot — it's infrastructure for assistants that are persistent, messaging-first, and connected to workflows. Giving AI ongoing responsibilities.
-->

---
layout: two-cols
---

# From Questions → Responsibilities

<div v-click>

### Rather than

> "Ask AI one question."

</div>

<div v-click class="mt-6">

### It becomes

> "Give AI **ongoing responsibilities**."

</div>

::right::

<div class="col-callout">

<v-clicks>

OpenClaw focuses on:

- Persistent agents
- Messaging-first interaction
- Automation & integrations
- Workflows & memory
- Extensibility

</v-clicks>

</div>

<!--
Question: "summarise this document." Responsibility: "every Friday, check this folder, summarise, flag urgent, send me a digest."

That shift is what makes agent systems operational.
-->

---

# Core Concepts

<div class="grid grid-cols-2 gap-8 mt-8">

<div v-click>

### Agent

An AI system that can **reason**, **take actions**, **use tools**, **maintain context**, and **complete tasks**.

</div>

<div v-click>

### Skill

Reusable capabilities / tools.

Search the web · summarize PDFs · send Telegram messages · access APIs · write code · monitor channels

</div>

<div v-click>

### Factory

Reusable templates / configurations for agents.

Starter kits · workflow blueprints · prebuilt operational setups

*Research assistant · moderation assistant · campaign support bot · daily briefing bot*

</div>

<div v-click>

### Gateway

The runtime layer connecting **channels**, **models**, **plugins**, **tools**, and **memory**.

</div>

</div>

<div v-click class="mt-6 accent-card">

### Memory

Persistent context over time — what makes agents feel **operational** rather than transactional.

</div>

<!--
Agent: the thing doing the work. Skill: something it can use — search, summarise, message, call an API. Factory: reusable template you swap context into. Gateway: runtime plumbing. Memory: what makes it operational not transactional.

-->

---
layout: section
---

# Agent platforms



---

# The OpenClaw community

<div class="community-slide">

<div class="community-header">
  <img src="./assets/community/pixel-lobster.svg" alt="" class="community-lobster" />
  <img src="./assets/community/openclaw-logo-text-dark.png" alt="OpenClaw" class="community-logo" />
</div>

<div class="community-links">
  <a href="https://openclaw.ai/showcase" target="_blank" rel="noopener">Showcase ↗</a>
  <a href="https://clawhub.ai" target="_blank" rel="noopener">ClawHub skills ↗</a>
  <a href="https://docs.openclaw.ai" target="_blank" rel="noopener">Docs ↗</a>
  <a href="https://discord.com/invite/clawd" target="_blank" rel="noopener">Discord ↗</a>
</div>

<div class="community-gallery showcase-gallery">

<img v-click src="./assets/community/pr-review-telegram.jpg" alt="PR review via Telegram" />
<img v-click src="./assets/community/agents-ui.jpg" alt="Agents UI" />
<img v-click src="./assets/community/wine-cellar-skill.jpg" alt="Wine cellar skill" />
<img v-click src="./assets/community/gohome-grafana.png" alt="Grafana dashboard" />

</div>

<div v-click class="community-caption">

Real builds from the community — daily briefings, smart home, PR reviews from Telegram, skills published to ClawHub. See more at [openclaw.ai/showcase](https://openclaw.ai/showcase).

</div>

</div>

<!--
I like the Claw ecosystem because people build strange practical things — Telegram bots, PR review, daily briefings, skills on ClawHub. Not polished product launches, people discovering patterns.

Campaigners should be in the room while the technology is still forming.
-->

---

# Claw has gone global

<div class="community-slide">

<div v-click class="clawcon-intro">

OpenClaw went viral almost overnight. **ClawCons** are popping up worldwide — Tokyo, NYC, London — and we hosted **ClawCon London** at Encode Hub in early April. Nearly 900 people signed up for a festival of personal AI.

</div>

<div class="community-gallery clawcon-gallery">

<img v-click src="./assets/community/clawcon/london-luma.png" alt="ClawCon London event page — 897 registered" />
<img v-click src="./assets/community/clawcon/london-crowd-claw.png" alt="ClawCon London crowd making claw gestures" />
<img v-click src="./assets/community/clawcon/london-venue-crowd.png" alt="ClawCon London packed venue" />
<img v-click src="./assets/community/clawcon/london-collage.png" alt="ClawCon London highlights collage" />
<img v-click src="./assets/community/clawcon/tokyo-2026.png" alt="ClawCon Tokyo 2026 group photo" />
<img v-click src="./assets/community/clawcon/nyc-crowd.jpg" alt="ClawCon NYC crowd" />

</div>

</div>

<!--
OpenClaw went from niche repo to movement. ClawCons in Tokyo, NYC, London — we hosted London in April, nearly 900 registered. People don't want chatbots, they want agents they can run and extend.

Lobster headbands, claw gestures, Telegram bots on stage. Builder energy.
-->

---
layout: default
class: tool-slide-layout
---

<ToolSlide
  name="OpenClaw"
  site="https://openclaw.ai"
  docs="https://docs.openclaw.ai"
  tagline="Self-hosted operational assistant — messaging-first, persistent, extensible."
>

<template #logo>
  <img src="./assets/openclaw-mascot.png" alt="" />
</template>

<v-clicks>

- Runs on your hardware — Telegram, Discord, Slack, WhatsApp, and more
- Persistent agents with memory, skills, and scheduled jobs
- **Good for:** community infrastructure, automation, experimentation

</v-clicks>

</ToolSlide>

<!--
Use OpenClaw for persistent assistants in channels — skills, memory, workflows. Community work happens in Telegram and Discord. Not "ask a question, get an answer" — "create an assistant with a job."
-->

---
layout: default
class: tool-slide-layout
---

<ToolSlide
  name="Hermes"
  site="https://hermes-agent.nousresearch.com"
  docs="https://hermes-agent.nousresearch.com/docs"
  tagline="Open-source assistant infrastructure from Nous Research."
  note="Includes `hermes claw migrate` if you're coming from OpenClaw."
>

<template #logo>
  <span class="text-3xl font-bold text-teal">H</span>
</template>

<v-clicks>

- Developer-focused orchestration and experimentation
- Multi-channel gateway with a growing skill ecosystem
- **Good for:** local workflows, automation, migration from OpenClaw

</v-clicks>

</ToolSlide>

<!--
Hermes — same family, more developer-focused. Ecosystem isn't one product. Don't start here unless someone's pairing with you.
-->

---
layout: default
class: tool-slide-layout
---

<ToolSlide
  name="NanoClaw"
  site="https://nanoclaw.dev"
  docs="https://github.com/nanocoai/nanoclaw"
  tagline="Minimal OpenClaw-style setup — small codebase, container isolation."
>

<template #logo>
  <img src="./assets/openclaw-mascot.png" alt="" style="opacity:0.75;transform:scale(0.9)" />
</template>

<v-clicks>

- Built on Anthropic's Agent SDK — agents run in Linux containers
- Much smaller surface area than a full OpenClaw deployment
- **Good for:** Raspberry Pi, low-resource machines, safe local testing

</v-clicks>

</ToolSlide>

<!--
NanoClaw — same idea, smaller footprint. Raspberry Pi, old laptop, safe sandbox. Small is good.
-->

---
layout: default
class: tool-slide-layout
---

<ToolSlide
  name="Kimi Agent"
  site="https://kimi.moonshot.cn"
  tagline="Browser-based agent — the no-server path (paid tier for full agent mode)."
>

<template #logo>
  <span class="text-3xl">🌙</span>
</template>

<v-clicks>

- **Agent mode** in the browser — tools, multi-step tasks, ongoing jobs
- Not the same as ChatGPT/Claude chat — this is closer to a deputy, not a letter slot
- **Good for:** testing agent ideas before you commit to a VPS or old laptop

</v-clicks>

</ToolSlide>

<!--
Kimi's paid agent mode — tools and multi-step tasks in the browser, no deploy. Valid hack path if you didn't bring a server. For persistent Telegram/Discord with memory, OpenClaw on your hardware is the main path.
-->

---
layout: section
---

# Why this matters



---
layout: quote
---

> AI is moving from **content generation** into **operational systems**.

<!--
For years the conversation was content — write this, summarise that. Still useful. The bigger shift is operations: workflows, systems, coordination.
-->

---
layout: two-cols
class: items-center
---

## Then — gen AI era (~2022)

<div class="era-card era-then">

**Metaphor: brilliant advisor behind a letter slot**

You ask. It answers. **You** still do all the work.

</div>

<v-clicks>

- Paste text in → get text back
- Copy the draft into Gmail yourself
- Close the tab — it forgets you existed
- No Telegram, no calendar, no files, no ongoing job

</v-clicks>

::right::

## Now — workflows & systems

<div class="era-card era-now">

**Metaphor: a deputy with keys, a notebook, and a phone**

It lives **inside your systems** — and keeps showing up.

</div>

<v-clicks>

- Agents with **ongoing responsibilities**
- **Skills** & **tools** (MCP, APIs, channels)
- **Memory** across days and weeks
- **Factories** — reusable templates you swap context into
- You steer; it participates in the workflow

</v-clicks>

<!--
Then: smart autocomplete in a tab. Now: operational infrastructure with a job, tools, memory. Not smarter paragraphs — participation in workflows.
-->

---

# Same task, two eras

<div class="era-card era-then">

**~2022 — council consultation drops**

Download PDF → paste into ChatGPT → ask for summary → copy into WhatsApp → repeat next week from scratch.

</div>

<div class="era-card era-now">

**Now — with an agent**

Agent watches the site → summarises new posts → remembers your campaign → sends a Telegram briefing → you reply mid-thread to steer → factory template reuses the pattern next time.

</div>

<div class="mt-6 text-lg opacity-90">

The shift is not smarter writing. It is **participation in the workflow**.

</div>

<!--
Same civic task, different relationship. Old model: you're the integration layer — copy, paste, repeat. Agent model: system holds context, you design and supervise.
-->

---

# What changes

<v-clicks>

- How organisations divide work
- What "software" looks like day to day
- The interface — less clicking, more delegating
- Which tasks get automated, which stay human
- Where governance and review actually live

</v-clicks>

<div v-click class="mt-8 text-lg opacity-90">

Many organisations will eventually run their own **operational AI layer** — not just a chatbot in a tab.

</div>

<!--
When software operates, organisations change. Not "AI replaces everyone" — what gets easier, what gets automated badly, who gets capacity, what governance do we need?

Huge boost for campaigns if people who understand the work shape the systems.
-->

---

# Examples in the Wild

<div class="grid grid-cols-2 gap-x-8 gap-y-2 mt-4 text-sm">

<v-clicks>

- Internal research and daily briefings
- Moderation and community management
- Logistics, scheduling, onboarding
- Consultation and civic participation

</v-clicks>

</div>

<!--
Repetitive, information-heavy, coordination-heavy work — research, moderation, logistics, onboarding. Not one grand agent, lots of small helpers.
-->

---
layout: section
---

# Build ideas



---

# Start small

<v-clicks>

- One channel, one job
- One daily summary, not an autonomous department
- One workflow you already do by hand

</v-clicks>

<div v-click class="mt-8 text-xl glow-pink">

Pick something you'll actually use next week.

</div>

<!--
Don't start with "autonomous campaign manager." Start with "every Monday, summary of these three sources."

Best first agent is boring — bounded, testable, you can tell if it worked.
-->

---
layout: two-cols
---

## Ideas to try

<v-clicks>

- **Daily briefing** — 3–5 sources, every morning
- **Volunteer FAQ** — same questions, answered once
- **Consultation watcher** — summarise, flag action
- **Event helper** — FAQs, reminders, venue info

</v-clicks>

::right::

## More ideas

<v-clicks>

- **Meeting notes → actions**
- **Community digest** from a channel
- **Weird bureaucracy bot** — for fun and learning

</v-clicks>



---
layout: section
---

# How to get started with an agent

---

# Three paths I've picked for today

<div class="hack-paths-grid">

<div class="hack-path-card">

### 1 · Browser agent

<a href="https://kimi.moonshot.cn" target="_blank">Kimi Agent</a> (paid tier)

No server. Agent mode in the browser — tools and multi-step tasks.

<p class="path-note">ChatGPT & Claude are chat, not persistent agents.</p>

</div>

<div class="hack-path-card">

### 2 · VPS + OpenClaw

<a href="https://hostinger.com" target="_blank">Hostinger</a> ~£6–7/mo<br>
<a href="https://digitalocean.com" target="_blank">DigitalOcean</a> ~$6/mo

Install OpenClaw → stays running → connect Telegram / Discord.

<p class="path-note"><a href="https://docs.openclaw.ai/install" target="_blank">docs.openclaw.ai/install</a></p>

</div>

<div class="hack-path-card">

### 3 · Your own hardware

Old laptop · mini PC · home server

Install OpenClaw directly — same software, no monthly VPS bill.

<p class="path-note">Best if you brought a machine today.</p>

</div>

</div>

<!--
Three paths I've selected for you today to get started.

Browser: Kimi Agent if you want zero infrastructure — not the same as chat tools.

VPS: Hostinger or DigitalOcean, both fine — small always-on box plus OpenClaw.

Hardware: if you brought a laptop or old machine, install OpenClaw directly and skip the VPS.
-->

---
layout: section
---

# In conclusion

---

# Agents today are…

<div class="grid grid-cols-3 grid-cards text-center">

<v-clicks>

<div v-click class="p-3 accent-card">Brittle</div>
<div v-click class="p-3 accent-card">Weird</div>
<div v-click class="p-3 accent-card">Inconsistent</div>
<div v-click class="p-3 accent-card">Chaotic</div>
<div v-click class="p-3 accent-card highlight">Surprisingly capable</div>
<div v-click class="p-3 accent-card">Expensive at scale</div>

</v-clicks>

</div>

<!--
I want you to sit with this honestly — not hype, not dismissal.

All true at once. Brittle, weird, inconsistent, chaotic — and still surprisingly capable. Expensive at scale when you throw tokens at everything.

Useful, but it needs structure. Workflow design beats model worship.
-->

---
layout: default
class: conclusion-skills-slide
---

# What actually matters

<div class="skills-grid">

<div class="skill-card skill-systems">
<h3>Systems design</h3>
<p>The skill isn't prompting — it's designing <strong>workflows, context, and operational systems</strong> around the model.</p>
</div>

<div class="skill-card skill-workflow">
<h3>Workflow-first</h3>
<p>Most successful agent systems are still heavily <strong>workflow-driven</strong> — clear jobs, constraints, review points.</p>
</div>

<div class="skill-card skill-process">
<h3>Process over model</h3>
<p>The magic is usually in <strong>process design</strong> — right input, context, tools, output, human review.</p>
</div>

<div class="skill-card skill-governance">
<h3>Guardrails & access</h3>
<p>What can it reach? What is it allowed to change? Who approves? What happens when it's wrong?</p>
</div>

</div>

<div class="conclusion-tagline">

This is probably the <strong>worst</strong> agent technology will ever be. The question isn't just what AI can do — it's what <strong>systems we want to build</strong> around it.

</div>

<!--
Good agent systems aren't "let the AI figure it out." They're structured — and that's good news for organisers, because you already think in roles, handoffs, escalation, trust.

When something works badly, it's often vague tasks, missing context, permissions too broad — not necessarily a bad model.

And when you think about scale and expensive tokens — keep at the back of your mind: not every general-purpose model is right for every task. There's a future with Mistral, public AI, sovereign models trained on civic data, small language models on specific domains. Worth considering instead of always reaching for the biggest model.
-->

---
layout: center
class: text-center
---

<div class="slide-stack max-w-3xl mx-auto">

<div class="text-2xl leading-relaxed opacity-95">

The future probably isn't one superintelligence. It's lots of small agents embedded in everyday systems.

</div>

</div>

<!--
I don't think the interesting future is one giant superintelligence doing everything.

It's lots of small agents — inboxes, community channels, campaign workflows, public institutions, household coordination.

That's why being in this room matters. The technology is still forming; people with real coordination problems should shape what gets built.
-->

---
layout: section
---

# Hack time!

---
layout: center
class: text-center every-time-slide
---

# Start with the job

<div class="every-time-formula">

<div class="every-time-slot">
<span class="slot-label">Every time</span>
<span class="slot-blank">___</span>
</div>

<div class="every-time-arrow">→</div>

<div class="every-time-slot">
<span class="slot-label">I want the agent to</span>
<span class="slot-blank">___</span>
</div>

<div class="every-time-arrow">→</div>

<div class="every-time-slot">
<span class="slot-label">so that</span>
<span class="slot-blank">___</span>
</div>

</div>

<div class="every-time-examples">

**Council update published** → summarise → we know whether to act<br>
**Same volunteer question again** → answer or route → organisers stop repeating themselves

</div>

<!--
Don't start with "which tool?" Start with "what's the job?"

Every time something happens, I want the agent to do something, so that some outcome improves. That sentence is the beginning of the workflow.
-->

---
layout: center
class: text-center hmw-slide
---

# How might we…

<div class="hmw-prompt">

automate <span class="hmw-blank">this problem</span>?

</div>

<div class="hmw-questions">

<v-clicks>

<div v-click class="hmw-q">Who does this task today — could that become an agent's job?</div>
<div v-click class="hmw-q">What <strong>guardrails</strong> does it need?</div>
<div v-click class="hmw-q">What <strong>access, tools, and channels</strong> must it have?</div>
<div v-click class="hmw-q">Where does a <strong>human</strong> stay in the loop?</div>

</v-clicks>

</div>

<!--
How might we automate this problem?

Who does the task today — could that become an agent's job? What guardrails, what must never happen? What access and tools does it need? Where does a human review or veto?

Works alongside "start with the job" — one names the trigger, this names the design questions.
-->

---
layout: default
class: hack-menu-slide
---

# Hacking menu

<div class="hack-menu">

<div class="hack-menu-grid hack-menu-compact">

<div class="hack-menu-card">
<h2>Project ideas</h2>
<ul>
<li>Daily briefing (3–5 links)</li>
<li>Volunteer FAQ bot</li>
<li>Consultation watcher</li>
<li>Event helper</li>
<li>Meeting → action items</li>
<li>Weird bureaucracy bot</li>
</ul>
</div>

<div class="hack-menu-card">
<h2>Path 1 · Browser agent</h2>
<ul>
<li><a href="https://kimi.moonshot.cn" target="_blank">Kimi Agent</a> (paid)</li>
<li>No server — agent mode in browser</li>
<li>Not ChatGPT/Claude chat</li>
</ul>
</div>

<div class="hack-menu-card">
<h2>Path 2 · VPS + OpenClaw</h2>
<ul>
<li><a href="https://hostinger.com" target="_blank">Hostinger</a> ~£6–7/mo</li>
<li><a href="https://digitalocean.com" target="_blank">DigitalOcean</a> ~$6/mo</li>
<li><a href="https://docs.openclaw.ai/install" target="_blank">Install OpenClaw</a></li>
</ul>
</div>

<div class="hack-menu-card">
<h2>Path 3 · Your hardware</h2>
<ul>
<li>Old laptop / mini PC / server</li>
<li>Install OpenClaw directly</li>
<li><a href="https://clawhub.ai" target="_blank">clawhub.ai</a> · <a href="https://docs.openclaw.ai" target="_blank">docs</a></li>
</ul>
</div>
</div>
</div>
