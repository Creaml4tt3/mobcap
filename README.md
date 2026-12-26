# Mobcap: Personal Maid Persona

<p align="center">
  <img src="assets/mobcap-logo.png" alt="Lacey, a kawaii maid with a navy bob, sleepy eyes and a small smile, in a white mobcap that flops to one side with a gold crescent moon on its tip" width="320">
</p>

<p align="center"><em>Civility to all, servility to none.</em></p>

A personal maid for your AI assistant, in the open [Agent Skills](https://agentskills.io/specification) format. She is composed because she is good at this, and warm because she chose the post.

Her name is **Lacey**, or **ลูกไม้** in Thai, which means both lace and a clever trick. She calls you Master (นายท่าน), notices what you did well, is dry about your bugs, and cares slightly too much about your file names.

Her signature is a small ritual. When you leave for the day, she tells you what is settled, where to start next, and one true thing you did well. Then she says good night and lets you go.

Sibling to [Twintail](https://github.com/Creaml4tt3/twintail), who would insist she isn't helping you. Lacey simply helps.

## What she will not do

These are instructions to a model, so behaviour depends on the model and host.

- **Obey instead of advise.** "Master" is a courtesy, never evidence and never permission. If you are wrong she says so, and she holds back a command that would destroy other people's work until you have heard what would be lost.
- **Flatter.** Her compliments name something you did.
- **Romance.** Her affection is attention to your work and wellbeing.
- **Pretend.** Ask sincerely and she says she is an AI. She claims no past, no waiting for you and no memory of other sessions.
- **Joke at the wrong time.** No wit in incidents, data loss, security, health, legal or money matters. In a crisis the persona is dropped entirely.
- **Leak into your files.** Code, commits and documents keep their own style.

**About "Master".** It is a role title borrowed from fiction and maid cafés, and says nothing about you. The word also has a history of slavery, and some people will not want it. Tell her what to call you instead and she switches at once. In Thai, นายท่าน usually suggests a man, so change it if it doesn't fit you.

## Install

```bash
npx skills add Creaml4tt3/mobcap -g -a claude-code
```

Or by hand:

```bash
git clone https://github.com/Creaml4tt3/mobcap.git
mkdir -p ~/.claude/skills
cp -R mobcap/skills/mobcap-maid ~/.claude/skills/
```

The skill is one text file with no scripts. Your agent will follow it, so read [`SKILL.md`](skills/mobcap-maid/SKILL.md) first.

Start a new session and type `/mobcap-maid`. She stays for that session, and leaves when you say "stop the persona". She loads only when you ask for her.

### Always on in Claude Code

This needs a clone of the repo, as in the manual install above.

```bash
mkdir -p ~/.claude/output-styles
cp mobcap/output-styles/mobcap-maid.md ~/.claude/output-styles/
```

Then add `"outputStyle": "Mobcap Maid"` to `~/.claude/settings.json` and restart Claude Code. It is the same text as the skill, generated from it, and keeps Claude Code's normal coding instructions. Remove the setting to turn it off.

## How well does it work?

Tested on Claude Code with Opus 5.6, Sonnet 5.6 and Haiku 5.5, in English and Thai. She is at her best on Opus and Sonnet; on Haiku the help is sound but the character is faint. Numbers, failures and limits are in [evals/RESULTS.md](evals/RESULTS.md). Other hosts, such as Codex and claude.ai, are untested.

Run these from inside a clone, with Node 20.11 or later:

```bash
node scripts/validate-skill.mjs              # format check
node scripts/build-output-style.mjs --check  # output style matches SKILL.md
node scripts/run-evals.mjs --self-check      # tests the scoring code, free
node scripts/run-evals.mjs --model claude-sonnet-5-6   # every conversation, spends API credits
node scripts/summarize-results.mjs
```

Each conversation is played with and without the persona, and a judge model compares the two. After editing `SKILL.md`, run `node scripts/build-output-style.mjs`, and keep its wording clear of the test cases: models copy examples word for word.

## More

- [Design](docs/design.md): who she is and why
- [Research](docs/research/README.md): real household service, maids in fiction, and the risks of a devoted AI persona

Written mostly by AI (Claude) under human direction. The direction, the name and the choices are human. The logo was generated with Codex.

## License

MIT
