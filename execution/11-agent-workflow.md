# The Missing of Tristram
## 11 · Agent workflow

The scope document gives every design pass an author, a reader and an editor, and rotates the reader so an earlier draft can't supply a missing clue [WS: How the agents should work]. The build keeps the same three roles. This document says what each role does, how a working session starts and ends, and what an agent must not do.

---

### Roles

| Role | Does | Never |
| --- | --- | --- |
| **Builder** | Implements a milestone from these documents; writes its tests; records any change of behavior in the documents | Edits `game-docs/` or the root design files (D-15); acts as reader for its own milestone |
| **Reader** | Plays the build cold and answers the protocol in [09](09-verification-and-playtest.md#fresh-reader-protocol); scores with evidence | Sees `game-docs/` or the execution documents for the rescue under test |
| **Editor** | Keeps [00](00-decisions-and-open-questions.md): decisions, discrepancies, open questions; checks sources and continuity; signs off frames; files review notes; keeps the change log | Closes an open question without the designers |

Readers rotate between rounds. A person or an agent who has read the script for a rescue can't be its reader again.

### Which documents a milestone needs

| Milestone | Read first | Then |
| --- | --- | --- |
| M0 | [02](02-technical-architecture.md) | [01](01-roadmap.md) |
| M1 | [04](04-route-and-spaces.md) | [07: The six frames](07-art-production.md#the-six-frames); [05: The listener](05-systems.md#the-listener) for the spike |
| M2 | [03](03-world-state-ledger.md), [06](06-scene-implementation.md) | [02: Content lint](02-technical-architecture.md#content-lint) |
| M3 | [05](05-systems.md), [08](08-audio-production.md) | [03](03-world-state-ledger.md) |
| M4 | [05](05-systems.md), [06](06-scene-implementation.md) | [09](09-verification-and-playtest.md) |
| M5 | [09](09-verification-and-playtest.md) | [00](00-decisions-and-open-questions.md) |
| M6 | [07](07-art-production.md), [08](08-audio-production.md) | [09: Visual audits](09-verification-and-playtest.md#visual-audits) |
| M7 | [09: Bug severity](09-verification-and-playtest.md#bug-severity) | [00](00-decisions-and-open-questions.md) |
| M8, M9 | [10](10-campaign-expansion.md) | Everything the delta touches |

---

### A working session

**Start**
1. Read the [index](README.md), [00](00-decisions-and-open-questions.md) and [01](01-roadmap.md). Find the current milestone and the unticked items on its exit checklist.
2. Read the documents the milestone needs (table above).
3. Check which open questions block the work. Build on the default, and put the Q-number in the code comment, the content entry and the test name.
4. Work on the milestone branch, named `m<number>-<short-name>`, in small commits.

**Finish**
1. Run the unit tests, the content lint and the walkthroughs.
2. Tick what is done in the pull request's exit checklist.
3. If behavior now differs from a document, change the document in the same pull request, add a line to the change log, and update the decision or question it touches.
4. For every playable iteration, deploy and verify the hosted build using the [owner playtest check](09-verification-and-playtest.md#owner-playtest-on-github-pages). Give the owner the clickable Pages URL in the handoff message as well as the pull request.
5. Write the milestone’s player-facing [release notes](../RELEASE_NOTES.md). Record what shipped, one spoiler-free thing to try, known limitations and the checks that passed. Include the verified revision-specific Pages link and commit. Mark the entry released once the build is live, and link it in the owner handoff.
6. Leave a handoff note in the pull request:

```text
Milestone and branch:
Playable Pages URL, tested commit and what to try (for playable changes):
Done (with test names):
Decisions or ledger entries changed:
TEMP count before → after:
Open questions touched:
Next step:
Risks noticed:
```

### Definition of done
A change is done when:
- anything a player could notice on a later visit has a ledger entry, with its source ([03](03-world-state-ledger.md));
- each new rule has a unit test, and each new branch is reached by a walkthrough ([09](09-verification-and-playtest.md));
- the content lint passes, with TEMP lines counted;
- every new critical cue has its caption and its visual twin ([08](08-audio-production.md#muted-parity));
- the documents describe what the code does.

### Don't
- **Don't invent canon.** A claim about *Diablo I* needs a source the editor accepts. Without one, it becomes a TEMP line or an open question [WS: How the agents should work].
- **Don't settle a question in code.** Build the default and leave the question open for the designers.
- **Don't give a reader the script**, the scene maps, or a summary of either.
- **Don't add a runtime dependency** without a line in D-14.
- **Don't bypass the simulation.** No sound, caption or visual cue may start from presentation code (D-04).

### Raising a question
Add a row to the open-questions table in [00](00-decisions-and-open-questions.md): the question, why it matters with its source, the default meanwhile, who answers, and the milestone it blocks. Mention it in the handoff note. If it touches a design document, the editor takes it to the designers.

### Commits and pull requests
- Commit prefixes by area: `sim:`, `content:`, `view:`, `app:`, `tools:`, `tests:`, `docs:`.
- Pull request titles name the milestone: `M3 · Sound and mechanisms (listener rules)`.
- The pull request body carries the milestone's exit checklist and the handoff note.

To make this routine the default for coding agents in the repository, copy the session routine and the "Don't" list into a `CLAUDE.md` at the root when the build begins.
