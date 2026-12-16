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

I heard you've been wanting to learn more about this space, so today we'll go through the terminology together, then actually hack on something.

Some of you may know I've been using OpenClaw since it came out earlier this year. I run ClawClub — our monthly hack nights — and co-organised ClawCon London in April. Nearly 900 people showed up for an evening about personal AI agents, which tells you something about how fast this is moving.

This isn't a coding bootcamp. I'm not going to turn anyone into an AI engineer in the next hour. The goal is orientation — enough language and context that when someone says "agents," "skills," or "factories," you know what they mean — and then we build or sketch one small thing together.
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
When a space moves this fast, it's easy to feel like you're either fully in or completely outside of it. That's not true.

You don't need to memorise every model name or framework. What you need is enough orientation to look at a tool and say: okay, that's a persistent assistant, that's a browser experiment, that's probably overkill for me, that one might actually help next week.

That's what today is — a map of the landscape, not a bootcamp.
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
Walk through each bullet:

Get oriented — the field is moving quickly and the vocabulary keeps shifting. Agents, skills, factories — we'll define all of that.

Learn the vocabulary — so when you read docs or hear people at events, you're not lost.

See what people are actually building — not hype demos, real Telegram bots and briefing workflows from the community.

Leave with something to try — that's the hack session at the end.

Two parts today: first the survey, then time to hack. Hack broadly — wire up OpenClaw, sketch a workflow, build a briefing prompt, ask us which tool fits your idea. Everyone leaves with a different next step, and that's fine.
-->

---
layout: quote
---

> Agents are less about magic intelligence and more about **workflows, orchestration, memory, and operational systems**.

<!--
The hype version of agents: the computer is alive now, it can do everything, we're all going to be replaced by Friday.

The useful version is much more boring and much more powerful. Agents connect a model to tools, memory, instructions, channels, and workflows. The model is one piece.

So the important question isn't "is the model smart enough?" It's "what system have you put around it?"

What does it know? What can it access? What is it allowed to do? Where does a human review it? What happens when it's wrong?

That's agent design — and it's mostly workflow design, not wizardry.
-->

---
layout: quote
---

> The important shift is from AI that **answers questions** → AI that **participates in systems**.

<!--
We're used to AI as something in a browser tab. You ask a question, get an answer, copy it into Gmail or a Google Doc, close the tab, start again tomorrow.

Agent systems participate in the actual flow of work. They sit closer to your tools, your channels, your documents, your Telegram groups, your campaign spreadsheets.

For organisers and campaigners that's the whole point. Your work isn't just writing — it's coordination, memory, noticing what changed, following up, making sure the right person sees the right thing at the right time.

That's the shift this quote is naming.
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
Most of us met AI through chatbots. Write this email, summarise this article, explain this policy paragraph. Genuinely useful.

But the interesting question now is: what happens when the AI can use tools? Look things up on the web, read a file, call an API, send a message to a channel, monitor something on a schedule, remember what happened last week?

That's the shift from answering questions to doing things. That's agents.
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
Walk the left column — these should feel ordinary, not sci-fi.

Book meetings, monitor inboxes, summarise a busy community channel, run a research task, interact in Discord or Telegram, handle repetitive ops work, coordinate across tools. None of this requires imagining a superintelligence.

Give concrete examples if you have time:

An assistant that checks a council website every morning and tells you if anything relevant changed. One that watches a volunteer channel and collects unanswered questions. One that turns a consultation PDF into a plain-English briefing. One that handles event FAQs and reminders.

Right column — the broader shift. We used to click through software. Increasingly we express intent and something operates on our behalf, within limits we set. Static software → systems that participate in the work — your inbox, your channel, your campaign.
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
Why now? Not one breakthrough — three things got good enough at the same time.

One: models got dramatically better. Longer context, better instruction-following, cheaper to run.

Two: tool use became reliable enough. Not perfect — still weird sometimes — but reliable enough that people started building real systems around it.

Three: open-source infrastructure matured. You don't need to be inside OpenAI or Google to run an agent anymore.

When those three land together, suddenly everyone says "agent" in meetings.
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
Left column — what modern models can actually do now. Reason through multi-step problems, hold whole documents or weeks of chat in context, call tools and APIs, work across files and browsers and channels.

Right column — logos are just "in the wild." Don't memorise them. The point is we now have many capable models, not just one. Cheaper options, open-weight models, long-context models, models that are good at different things.

For agent systems, the model is the brain-ish part. But a model without tools, memory, and a clear job is still mostly a chatbot in a tab.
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
Tool use is the practical unlock. Search the web, read and write files, call APIs, execute code, keep memory across sessions.

A model that only answers from inside the chat window is useful but limited. A model that can call tools interacts with the world around it — and that's why people started calling them agents.

This is also where risk enters. The moment you connect AI to tools, the questions become: what can it access, what can it change, who approves the action, what happens when it goes wrong?

Exciting and supervision-heavy at the same time.
-->

---

## 3. Open-Source Infrastructure*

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
These are always-on agent platforms — not chatbots, not model providers. OpenClaw, Hermes, NanoClaw, Kimi Agent. We'll go through each one shortly.

Not every tool here is perfect. Some are fiddly, moving quickly, held together with string and optimism and three environment variables.

But the direction is clear: people outside giant tech companies can now build small operational AI systems. That matters for civic tech, campaigns, communities — people with real coordination problems can prototype their own tools.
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
You might hear these benchmark names in articles or on Twitter, so here's just enough vocabulary.

SWE-Bench — can the agent write and fix real code? OSWorld and WebArena — can it use a computer or browse the web like a person? GAIA — multi-step reasoning with tools.

These are useful signals for researchers. They are not the same as asking: does this workflow actually help my organisation?

For us the benchmark is simpler: does it save time, reduce confusion, improve coordination, help someone make a better decision? Does the workflow work?
-->

---
layout: quote
---

> Benchmarks matter less than **workflows**.

<!--
Say this slowly if you can.

A high benchmark score does not mean an agent understands your campaign, your community norms, your data sensitivity, your risk tolerance, or your actual operational problem.

Workflow design is where the value lives. The process around the model matters more than the model's test score.
-->

---
layout: quote
---

> OpenClaw is an **open-source operational AI assistant platform**.

<!--
If someone asks for the one-sentence version of OpenClaw, this is it.

OpenClaw is not just a chatbot. It's open-source infrastructure for building AI assistants that are persistent, messaging-first, extensible, and connected to workflows.

You can think of it as a way to give AI ongoing responsibilities — not one-off questions, but jobs that keep running.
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
Left column — the shift from questions to responsibilities.

A question is: "summarise this document." A responsibility is: "every Friday, check this folder for new documents, summarise them, flag anything urgent, send me a draft digest."

A question is: "what does this policy mean?" A responsibility is: "monitor these consultation pages and tell us when something relevant opens."

Right column — what OpenClaw focuses on. Persistent agents, messaging-first (Telegram, Discord, etc.), automation and integrations, workflows and memory, extensibility through skills.

That shift from question to responsibility is what makes agent systems operational rather than transactional.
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
Agent: the thing doing the work. It reasons, takes actions, uses tools, maintains context, completes tasks.

Skill: a reusable capability the agent can invoke — search the web, summarise a PDF, send a Telegram message, call an API, monitor a channel.

Factory: a reusable template or configuration. Instead of rebuilding the same research assistant every time, you package the pattern — daily briefing bot, moderation assistant, campaign support bot.

Gateway: the runtime plumbing connecting channels, models, plugins, tools, and memory.

Memory: persistent context over time. The difference between a one-off chatbot and an assistant that remembers what it's doing across days and weeks.

Agents are assembled from pieces. Once you know the pieces, the space gets much less mysterious.
-->

---
layout: section
---

# Agent platforms

<!--
From here, one slide per always-on agent platform — not chatbots in a tab, not model providers.

ChatGPT and Claude are useful for drafting. They are not persistent operational agents. The question is: what keeps working when you close the laptop? We'll look at OpenClaw, Hermes, NanoClaw, and Kimi Agent.
-->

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
Point to the gallery as each image appears.

PR review from Telegram — someone reviewing a pull request from their phone. Agents UI — the dashboard for managing agents. Wine cellar skill — because of course someone built that. Grafana dashboard — home automation meets personal AI.

These are real community builds, not "hello world" demos. Daily briefings, smart home, skills published to ClawHub for others to reuse.

I like this ecosystem because people build strange, practical things. Not polished product launches — people discovering patterns by building.

Campaigners and organisers should be in the room while the technology is still forming. If the field is being shaped now, the people with real coordination problems should help shape it.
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
Something shifted in the last few months. OpenClaw stopped feeling like a niche GitHub repo and started feeling like a movement.

ClawCons are happening in Tokyo, New York, London. We hosted London at Encode Hub in early April — nearly 900 people registered for an evening about personal AI agents. Completely oversubscribed.

That tells you about the appetite. People don't just want chatbots. They want agents they can run, extend, connect to their lives.

The community is weird and wonderful — lobster headbands, claw gestures, people demoing Telegram bots and home dashboards on stage. Builder energy, not product launch energy.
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
OpenClaw is the centre of today's workshop.

Runs on your hardware — Telegram, Discord, Slack, WhatsApp, and more. Persistent agents with memory, skills, and scheduled jobs.

Good for community infrastructure because so much community work already happens in messaging spaces. That's where people coordinate.

The important distinction: not "ask a question, get an answer" but "create an assistant with a job." Point people to openclaw.ai, docs.openclaw.ai, clawhub.ai for skills.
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
Hermes is another tool in the same family — open-source assistant infrastructure from Nous Research.

More developer-focused and experimental. Multi-channel gateway, growing skill ecosystem. There's even a migration path if you're coming from OpenClaw.

What makes Hermes interesting: it's built around a learning loop — it can create skills from experience, improve them during use, search its own past conversations, build a model of you across sessions.

For this audience: you don't need to start here unless someone's pairing with you. But it's useful to know the ecosystem isn't one product — there are adjacent projects solving similar problems.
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
NanoClaw is the smaller, lighter-weight version in spirit.

Built on Anthropic's Agent SDK — agents run in Linux containers, so there's isolation between the agent and your main system. Much smaller surface area than a full OpenClaw deployment.

Good for Raspberry Pi, old laptops, low-resource machines, or safe local testing when you want a sandbox.

Small is good. Small is understandable. Small is easier to turn off when something goes wrong.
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
Kimi is the browser-first agent path for today.

Important distinction: most browser LLMs are chat. You ask, they answer, you copy-paste. Kimi's paid agent mode is different — tools, multi-step tasks, ongoing jobs in the browser without deploying anything.

That's a valid hack path if you didn't bring a server and don't want to touch a VPS today.

For persistent Telegram or Discord assistants with memory and skills, OpenClaw on your own hardware is still the main path we're teaching.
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
For the last couple of years, most of the AI conversation has been about content generation — write this, summarise that, draft this email, make an image.

That's still useful. But the more important shift is AI moving into operations — workflows, systems, coordination, things that keep running.

This section is why it matters for the people in this room specifically.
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
Walk through both columns — this is the mental model slide.

Then (~2022): brilliant advisor behind a letter slot. You ask, it answers, you do all the work. Paste text in, get text back, copy into Gmail, close the tab, it forgets you. No Telegram, no calendar, no ongoing job.

Now: a deputy with keys, a notebook, and a phone. Agents with ongoing responsibilities. Skills and tools — MCP, APIs, channels. Memory across days and weeks. Factories you swap context into. You steer; it participates in the workflow.

The shift isn't smarter paragraphs. It's participation in workflows.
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
Walk through this slowly — same civic task, two completely different relationships to the work.

Old model: council consultation drops. Download PDF, paste into ChatGPT, ask for summary, copy into WhatsApp, repeat next week from scratch. You are the integration layer — copy, paste, remember, repeat.

Agent model: agent watches the site, summarises new posts, remembers your campaign context, sends a Telegram briefing. You reply mid-thread to steer. Factory template reuses the pattern next time.

The shift is not smarter writing. It's participation in the workflow. You design and supervise; the system holds context and keeps the job running.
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
Walk each bullet — these are the second-order effects worth thinking about.

How organisations divide work. What software looks like day to day. The interface shifting from clicking to delegating. Which tasks get automated and which stay human. Where governance and review actually live.

This does not mean "AI replaces everyone." That's boring and politically lazy.

The interesting questions: what work becomes easier? What gets automated badly? Who gets more capacity? Who loses control? What new governance do we need?

Many organisations will eventually run their own operational AI layer — not just a chatbot in a tab. Huge capacity boost for campaigns and civic groups, but only if people who understand the work are involved in shaping the systems.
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
These are all places where organisations already have repetitive, information-heavy, coordination-heavy work.

Internal research and daily briefings — staying up to date without someone manually reading everything. Moderation and community management — surfacing problems without replacing human judgement. Logistics, scheduling, onboarding — answering the same question for the 50th time.

Consultation and civic participation — making dense institutional language accessible, watching for relevant updates.

Not one grand agent that does everything. Lots of small helpers embedded in everyday systems.
-->

---
layout: section
---

# Build ideas

<!--
Help people pick a bounded first project before we get to paths and tooling.

Emphasise: one channel, one job, something boring and testable they'll actually use next week — not an autonomous campaign manager.
-->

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

<!--
Left column — walk these as examples, not prescriptions.

Daily briefing: 3–5 sources every morning. Great because it has a clear rhythm and you can tell immediately if it's useful.

Volunteer FAQ: same questions answered once instead of organisers repeating themselves.

Consultation watcher: summarise new posts, flag if action needed — very relevant for campaigners.

Event helper: FAQs, reminders, venue info — events are bounded and messy in predictable ways.

Right column — meeting notes to action items, community digest from a channel, weird bureaucracy bot for fun and learning.

Pick one. Not twelve.
-->

---
layout: section
---

# How to get started with an agent

---

# Three paths I've picked for today

<div class="hack-paths-grid">

<div class="hack-path-card">

### 1 · Browser agent

<a href="https://kimi.moonshot.cn" target="_blank">Kimi Claw</a> (paid tier - $79/ month)

<a href="https://www.zo.computer/" target="_blank">Zo Computer</a> (original open claw)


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
Three paths I've selected for you today to get started. Match people to comfort level — not everyone needs a VPS today.

Path 1 — Browser agent. Kimi Agent, paid tier. No server, agent mode in the browser with tools and multi-step tasks. Important: ChatGPT and Claude are chat, not persistent agents. This is the zero-infrastructure option.

Path 2 — VPS + OpenClaw. Hostinger around £6–7 a month, DigitalOcean around $6 — both fine, it's a small always-on box. Install OpenClaw, connect Telegram or Discord, it stays running while you sleep. docs.openclaw.ai/install.

Path 3 — Your own hardware. Old laptop, mini PC, home server. Same OpenClaw software, no monthly VPS bill. Best if someone brought a machine today.

You don't have to pick the hardest path. Pick the one you'll actually finish in the next hour.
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
I want you to sit with this honestly — not as hype, not as dismissal.

Click through each word. Brittle — they fail in stupid ways. Weird — confidently wrong in creative ways. Inconsistent — great one day, broken the next. Chaotic — hard to predict. Surprisingly capable — and that's why people are excited. Expensive at scale — tokens add up if you're not careful.

All of these are true at the same time.

The right posture: this is useful, but it needs structure. Workflow design beats model worship.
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
Walk the four skill cards.

Systems design — the skill isn't prompting, it's designing workflows, context, and operational systems around the model.

Workflow-first — clear jobs, constraints, review points. Good news for organisers: you already think in roles, handoffs, escalation, trust. That's agent design language.

Process over model — right input, context, tools, output, human review. When something works badly it's often vague tasks, missing context, permissions too broad — not necessarily a "bad" model.

Guardrails and access — what can it reach, what can it change, who approves, what happens when it's wrong?

Tagline — this is probably the worst agent technology will ever be. And the political question: what systems do we want to build around it?

Keep at the back of your mind: not every general-purpose model is right for every task. There's a future with Mistral, public AI, sovereign models trained on civic data, small language models on specific domains — worth considering instead of always reaching for the biggest, most expensive model when you're thinking about scale and tokens.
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
Land this before hack time.

I don't think the interesting future is one giant superintelligence that does everything. I think the near future is lots of small agents embedded in everyday systems — your inbox, your community channels, your campaign workflows, public institutions, household coordination, admin, research.

That's why it matters to understand this now. And why being in this room matters — the technology is still forming, and people with real coordination problems should help shape what gets built.
-->

---
layout: section
---

# Hack time!

<!--
Questions if there are any, then into the job-first framing. Advance to the hack menu slide and leave it up.
-->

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
Hack time — don't start with "which tool should I use?" Start with "what's the job?"

Walk through the formula: Every time [something happens], I want the agent to [do something], so that [some outcome improves].

Examples on the slide — council update published → summarise → we know whether to act. Same volunteer question again → answer or route → organisers stop repeating themselves.

Ask people to fill in their own version out loud or on paper before they touch a tool. That sentence is the beginning of the workflow.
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
Another frame I use alongside "start with the job": how might we automate this problem?

Click through each question.

Who does this task today — could that become an agent's job? Look at the human workflow first.

What guardrails does it need — what must never happen, what lines must not be crossed?

What access, tools, and channels must it have to do the job properly?

Where does a human stay in the loop — review, veto, escalation?

One slide names the trigger, this one names the design questions. Then send people to the hack menu and leave that slide up.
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

<!--
Leave this slide up during hacking.

Point people at the menu — pick one project idea, pick one path, build something you might use next week. Flag us down anytime.

Path 1 if zero infrastructure. Path 2 for always-on Telegram or Discord. Path 3 if they brought hardware. Weird bureaucracy bot is a completely legitimate choice.
-->
