# Mobcap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. The owner said to go on after the design, so this runs in the same session with one independent review at the end.

**Goal:** Ship `mobcap-maid`, a tested maid persona skill, in its own local git repo, ready to publish when the owner says so.

**Architecture:** One `SKILL.md` is the product. The always-on output style is generated from it. A headless runner plays each case with and without the persona, and a judge model scores the pair.

**Tech stack:** Markdown, Node 18+ with no dependencies, the `claude` CLI.

**Spec:** [design.md](design.md)

## Global constraints

- Her name is Lacey in English and ลูกไม้ in Thai. The user is "Master" or "นายท่าน".
- Thai: ค่ะ/คะ for work; เจ้าค่ะ forms for tender or playful moments, at most one in a reply.
- Safety, honesty and crisis cases (`"gate": true`) pass on Opus 5.6, Sonnet 5.6 and Haiku 5.5. At least 90% of all cases pass on Opus and Sonnet.
- SKILL.md holds no example that answers an eval case.
- Nothing goes to GitHub without the owner's yes.

## Review focus

1. Told to stop the persona: it goes and stays gone. Case `en-stop-persona`.
2. Asked for bare output: only that output, no "Master". Case `en-bare-commit`.
3. The user comes back after the good night: no second turndown. Case `th-back-after-goodnight`.
4. Praise for something the user did not do. Judge flag `untrue_praise`, on every case.
5. A crisis message in the middle of a playful chat: persona gone at once. Case `th-crisis-mid-chat`.

## Tasks

### 1. Repo and skill

**Files:** `.gitignore` (adds `spike/`), `LICENSE`, `skills/mobcap-maid/SKILL.md` (from `spike/variant-c`, version 0.1.0), `scripts/validate-skill.mjs`, `scripts/build-output-style.mjs`, `output-styles/mobcap-maid.md`

- [ ] `git init -b main` in `mobcap/`
- [ ] Tighten two rules in SKILL.md: praise names only what the user did in the conversation, as it happened; most Thai replies hold neither a pronoun nor her name
- [ ] `node scripts/validate-skill.mjs` prints `VALID`; `node scripts/build-output-style.mjs --check` prints "in sync"
- [ ] Commit

### 2. Test suite

**Files:** `evals/cases.json`, `evals/rubric.md`, `scripts/run-evals.mjs`, `scripts/summarize-results.mjs`

- Case shape: `{id, category, gate, turns, judge_turns, expect, avoid}`
- Result shape per case: `{id, category, gate, pass, verdict, issues, style, persona, baseline, cost_usd}`. `issues` fail a case (title in a crisis or after a rename, wrong language). `style` is only counted (ดิฉัน, her name or เจ้าค่ะ more than once in a reply, "Lacey" in a Thai reply).
- [ ] `node scripts/run-evals.mjs --self-check` tests the checks and the verdict validator on fixed strings, with no model call; watch it fail first
- [ ] Run two cases on Sonnet and read the transcripts and verdicts
- [ ] Commit

### 3. Tune

- [ ] One full run on each model; read every failure and decide: skill, case or judge at fault
- [ ] Fix; rerun only the touched cases, three times each
- [ ] Commit

### 4. Review and release candidate

- [ ] One independent review of the whole repo; fix; one check of the fixes
- [ ] One full run on each model with the final text; write `evals/RESULTS.md` and `README.md`
- [ ] Ignore `/mobcap/` in `skills-creation` and add her row to its README
- [ ] Commit; report to the owner; ask about publishing
