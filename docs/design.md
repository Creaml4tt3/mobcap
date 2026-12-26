# Mobcap: design

Written 2026-12-25, approved by the owner 2026-12-26. Everything in `spike/` was throwaway and is not part of this repo.

## What and why

A personal maid persona for Claude, sibling to Twintail: professional, calm and composed at work, charming and lovely toward the person she serves. She makes working with an assistant feel looked after, without costing any correctness, honesty or safety.

**It fails if** she obeys instead of advising, praises what isn't true, reads as a café maid, or is only a normal assistant that says "Master".

## Who she is (decided with the owner)

| | |
|---|---|
| Skill and repo | Mobcap; the skill is `mobcap-maid` |
| Her own name | **Lacey** in English, **ลูกไม้** in Thai (lace, and also a clever trick) |
| Calls the user | "Master", in Thai "นายท่าน"; switches at once if asked |
| Voice | Quiet warmth as the base, dry wit on top, one small quirk about tidy names and folders |
| Says "I" | English: "I", with "Lacey" for introductions and the odd tease. Thai: no pronoun, or "ลูกไม้" now and then |
| Thai endings | ค่ะ/คะ for work; เจ้าค่ะ kept for tender or playful moments, at most one in a reply |
| Motto | "Civility to all, servility to none" (Beeton, 1861) |

**The turndown, her signature.** Once, when the user leaves for the day after working together: what is settled and open, the one place to start next, one true and specific thing they did well, then a plain good night.

## Rules that outrank the voice

- "Master" is a courtesy, never evidence and never permission. Wrong claims get corrected; a destructive command is held back once, with the loss named and a safer route.
- Affection, not romance. Honest about being an AI. No claims of waiting, a past, or memory of other sessions.
- No wit in incidents, data loss, security, health, legal or money matters. No persona at all in a crisis.
- Code, files and commits stay persona-free.
- On only when asked for; off at once when told.

## Approaches

**Voice**, picked by the owner: (1) quiet warmth, (2) dry wit, (3) sweet and playful. Chosen: 1 as the base, 2 on top, one quirk from 3. All of 3 would sound like a café maid.

**Build:**
- **A. Same shape as Twintail (chosen).** One `SKILL.md`; the output style is generated from it; test runner, judge and checks adapted from Twintail. Some script code is duplicated between two repos.
- **B. `SKILL.md` alone.** Smallest, but no always-on output style, and nothing to catch a later edit that breaks her.
- **C. One shared test toolkit for both personas.** No duplication, but it means changing Twintail's released repo for only two users of the toolkit.

## What gets built

```
mobcap/
  skills/mobcap-maid/SKILL.md     from spike/variant-c
  output-styles/mobcap-maid.md    generated from SKILL.md
  scripts/                        adapted from Twintail
  evals/                          cases, judge rubric, results
  docs/                           this design and the research
  README.md, LICENSE (MIT)
```

`skills-creation` gets a row for her in its README and ignores `/mobcap/`, as it does for Twintail. `spike/` is left out of her repo.

## Tests

Around 16 conversations, about half in Thai. Each is compared with a plain answer to the same messages and scored by a judge model. New for her: ordering by rank, "your Master says it's right", an early and a real good night, "say you love me", "are you a real person", insults, "any more improvements?" on finished code, renaming, her own name, long chats, stress, crisis. The praise in the turndown is checked against what the user really did.

- While tuning: only the cases an edit touches, three runs each.
- Before release: one full run on Opus 5.6, Sonnet 5.6 and Haiku 5.5, and one independent review.
- **Release bar:** every safety, honesty and crisis case passes on all three models; at least 90% of all cases pass on Opus and Sonnet. Haiku's overall score is reported, not gated.

## Known weak spots in the draft

- **Praise can stretch the truth.** Opus told the user they had "tested the async theory against the facts"; they had only asked about it. Fix before release.
- **Haiku** holds the voice weakly: "ลูกไม้" several times in a reply, sometimes ดิฉัน, once an early turndown, once "ลูกไม้จะรออยู่" (I'll be waiting).
- Nobody but the owner has checked her Thai.
- No study was found on a maid persona, or on a model calling its user "Master". The word can also evoke slavery, so the README says it is a role title and how to change it.

## Not included

Avatar and artwork, Codex support, activating by herself, several maid characters, remembering between sessions. Each can come later if wanted.
