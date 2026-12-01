# Roadmap

Milestones are cumulative. Each one leaves a playable build that can be opened locally in a browser (for example, by opening `index.html`).

## Milestone 1 — Smallest playable platformer
- [ ] Build one viewport-sized level from simple shapes, with a player, platforms, and a house goal.
- [ ] Move with left/right arrows and jump with Up; land on platforms and reach the house to complete the level.
- [ ] **Browser check:** Open the page, move and jump through the course, and reach the house without the level scrolling.

## Milestone 2 — First-attempt surprise
- [ ] Add the full-screen welcome message and Start button; give no other instructions before play.
- [ ] Add spikes hidden above/below tiles marked by thin blue borders. Reveal a spike on contact and end the first attempt with the permanent-death message.
- [ ] **Browser check:** Start a run, encounter a bordered tile, and verify the revealed spike and one-life ending.

## Milestone 3 — Repentance lesson and retry
- [ ] Show the repentance lesson messages in order, one per dark, full-screen white-text screen with a Continue button.
- [ ] Restart at the level start with a visible green checkpoint. Respawn there after each retry death, keeping revealed spikes visible.
- [ ] **Browser check:** Continue through the lesson, hit a spike more than once, and verify each retry starts at the checkpoint.

## Milestone 4 — Completion and final tuning
- [ ] Show both completion messages in order after the player reaches the house.
- [ ] Tune the course to start with easy jumps, build to a moderate challenge, and take under five minutes; verify it fits the viewport.
- [ ] **Browser check:** Play the complete flow from welcome screen through the final message at desktop viewport sizes.
