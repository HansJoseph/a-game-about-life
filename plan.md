# Game Plan

## Goal
Build a single-page browser platformer that teaches players—especially middle-school students—about repentance, persistence, and getting home with help.

## Who it's for
Anyone can play; the tone, short play time, and simple controls are designed with middle-school students in mind.

## Must-have features
- Use only HTML, CSS, and JavaScript. The game fills the browser viewport; each level stays fully in view while only the player sprite moves. Use simple square and triangle art, with a house as the goal.
- Include one short Repentance level, designed to take under five minutes: easy jumps at first, becoming moderately difficult. Left/right arrows move; Up jumps.
- Start on a full-viewport dark screen with white text, the exact welcome message from `prompt.md`, and a Start button. Give no other instructions before the first attempt.
- On the first attempt, hide spikes and mark their tiles with thin blue borders. The first spike collision reveals that spike and immediately ends the one-life attempt with the supplied permanent-death message.
- Present the repentance lesson one message at a time on full-screen dark screens with white text and a Continue button. Then restart the level with a visible green checkpoint at the starting point. Deaths during retries respawn the player there; revealed spikes stay visible.
- Reaching the house shows the supplied completion message across two Continue screens.

## Timeline
1. **Before play:** Welcome message, then Start.
2. **First death:** “You died. Permenantly. Game over. You'll never be getting back home.” Continue.
3. **Repentance lesson:** The full supplied message about life without a Savior, Jesus Christ, and learning through repeated attempts. Continue.
4. **Encouragement:** “Whenever you mess up, just choose to repent and get back on track! It's like being able to re-spawn in a video game.” Continue.
5. **Retry instructions:** “Now try the level again...” Explain that the player respawns at the green checkpoint at the level start. Continue to retry.
6. **Reach the house:** “Hooray! It took you a few tries, but you didn't give up and you made it home!” Continue.
7. **Final message:** “God's promise is that if we follow Him, and keep trying and enduring to the end, that one day we will be able to live with Him and have Eternal Life”.

## Features to add later
- Level 2: Scriptures, with blue tiles that kill, red tiles that reverse gravity, and green tiles to collect; collecting all green tiles turns the blue bridge tiles black. Show the lesson before the player continues after the first blue-tile death.
- Mobile touch controls.
- Level 3: Faith, with limited visibility and directions that ask the player to take a leap of faith.

## Out of scope
- Building Levels 2 or 3 or adding mobile controls in the first version.
- Features beyond the single-player, one-level browser game described above.
