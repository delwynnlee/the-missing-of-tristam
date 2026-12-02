# Working on The Missing of Tristram

Use the [execution index](execution/README.md) and the [agent workflow](execution/11-agent-workflow.md) for milestone scope, handoffs and design ownership.

### A working session

**Start**
1. Read the [index](execution/README.md), [00](execution/00-decisions-and-open-questions.md) and [01](execution/01-roadmap.md). Find the current milestone and the unticked items on its exit checklist.
2. Read the documents the milestone needs (table above).
3. Check which open questions block the work. Build on the default, and put the Q-number in the code comment, the content entry and the test name.
4. Work on the milestone branch, named `m<number>-<short-name>`, in small commits.

**Finish**
1. Run the unit tests, the content lint and the walkthroughs.
2. Tick what is done in the pull request's exit checklist.
3. If behavior now differs from a document, change the document in the same pull request, add a line to the change log, and update the decision or question it touches.
4. For every playable iteration, deploy and verify the hosted build using the [owner playtest check](execution/09-verification-and-playtest.md#owner-playtest-on-github-pages). Give the owner the clickable Pages URL in the handoff message as well as the pull request.
5. Write the milestone’s player-facing [release notes](RELEASE_NOTES.md). Record what shipped, one spoiler-free thing to try, known limitations and the checks that passed. Include the verified revision-specific Pages link and commit. Mark the entry released once the build is live, and link it in the owner handoff.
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
- each new rule has a unit test, and each new branch is reached by a walkthrough ([09](execution/09-verification-and-playtest.md));
- the content lint passes, with TEMP lines counted;
- every new critical cue has its caption and its visual twin ([08](08-audio-production.md#muted-parity));
- the documents describe what the code does.

### Don't
- **Don't invent canon.** A claim about *Diablo I* needs a source the editor accepts. Without one, it becomes a TEMP line or an open question [WS: How the agents should work].
- **Don't settle a question in code.** Build the default and leave the question open for the designers.
- **Don't give a reader the script**, the scene maps, or a summary of either.
- **Don't add a runtime dependency** without a line in D-14.
- **Don't bypass the simulation.** No sound, caption or visual cue may start from presentation code (D-04).

