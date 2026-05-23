# Greyson's Baldi's Basics Site — Design Spec
**Date:** 2026-05-22
**Stack:** Vite + React + Tailwind CSS + Framer Motion + React Router

---

## Overview

A locally hosted, visually rich personal website for Greyson (age 6), themed around Baldi's Basics in Education and Learning. Three sections accessible via a top navbar. Designed for a child who cannot read well yet — emphasis on large images, big buttons, bold colors, and minimal text throughout.

---

## Visual Theme

- **Colors:** Yellow and black primary palette (matches Baldi's game), chalkboard green accents, red for danger/detention moments
- **Font:** "Press Start 2P" (Google Fonts) — retro pixelated style that matches the game's 90s educational aesthetic
- **General UI:** Oversized buttons, large sprites, tap-friendly layout, icons over text wherever possible

---

## Architecture

Single-page React app with React Router v6 for tab navigation. No backend — runs locally via `npm run dev`.

```
Greysons_Site/
├── src/
│   ├── assets/
│   │   ├── sprites/     # Baldi character images (from The Spriters Resource)
│   │   └── sounds/      # Baldi audio files (from The Sounds Resource / itch.io)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── QuizGame/
│   │   │   ├── index.jsx
│   │   │   ├── BaldiReaction.jsx
│   │   │   ├── QuestionDisplay.jsx
│   │   │   ├── AnswerButtons.jsx
│   │   │   ├── LivesDisplay.jsx
│   │   │   └── DetentionScreen.jsx
│   │   ├── Showcase/
│   │   │   ├── index.jsx
│   │   │   ├── CharacterCard.jsx
│   │   │   ├── FactCard.jsx
│   │   │   └── YoutubeEmbed.jsx
│   │   └── Calculator/
│   │       ├── index.jsx
│   │       ├── CalcDisplay.jsx
│   │       └── CalcButton.jsx
│   ├── App.jsx
│   └── main.jsx
├── public/
└── package.json
```

---

## Section 1: Quiz Game

### Layout
Baldi's sprite is displayed large and prominently at the top/center. The math problem sits below him in big text. Large circular answer buttons fill the lower half of the screen.

### Mechanics
- **Question format:** Simple addition and subtraction, numbers 1–10 (e.g., "4 + 3 = ?")
- **Answer input:** 4 large clickable number buttons (one correct, three wrong distractors) — no keyboard required
- **Lives:** 3 hearts displayed at top of screen

### Reactions
- **Correct answer:** Baldi swaps to happy sprite + Framer Motion bounce animation + plays happy audio
- **Wrong answer:** Baldi swaps to angry sprite + Framer Motion shake animation + plays angry audio, one heart is removed
- **3rd wrong answer (Detention):** Screen flashes red, "DETENTION!" text appears large, ruler slap sound plays, Baldi's caught-you sprite shown — after 2 seconds resets to start screen
- **Win condition (10 correct in a row):** "YOU ESCAPED!" screen with Baldi happy sprite and celebratory sound — a "PLAY AGAIN" button resets score and lives and returns to the start screen

### State
- `score` — number of correct answers in current run
- `lives` — starts at 3
- `phase` — `'start' | 'playing' | 'detention' | 'escaped'`
- `currentQuestion` — randomly generated on each correct answer or page load
- `baldiMood` — `'idle' | 'happy' | 'angry' | 'caught'`

### Question Generation
Random integers 1–10 for both operands. Subtraction problems always produce a non-negative result (larger number first). New question generated after each answer.

---

## Section 2: Showcase

Three stacked visual sections:

### Character Gallery
Cards for: Baldi, Principal of the Thing, It's a Bully, Playtime, 1st Prize, Arts and Crafters. Each card shows:
- Character sprite (large)
- Character name in bold
- One short fun descriptor line (e.g., "He chases you with a ruler!")

### Fun Facts
5–6 large visual cards, each with a game icon/screenshot and one bold sentence of trivia. Examples:
- "There are 7 notebooks to collect!"
- "Baldi hears every door you open!"
- "The game was made by one person!"

### Baldi's Song
Centered YouTube embed (`https://www.youtube.com/watch?v=weZKm1kTrpc`) with a large "PLAY BALDI'S SONG!" label above it.

---

## Section 3: Calculator

### Layout
- Chalkboard-green background
- Baldi sprite peeking in from the right side
- Calculator centered on screen styled like a school notebook

### Buttons
- Large circular buttons: digits 0–9, +, −, ×, ÷, =
- Clear button styled as a red eraser icon
- All buttons have hover/press animations via Framer Motion

### Display
- Large chalkboard-style display at top showing the current equation as it builds
- Supports basic chained calculations (e.g., 5 + 3 − 2 =)

### Baldi Reaction
- Idle happy face while Greyson types
- Subtle nod animation when = is pressed

---

## Assets

### Sprites
- Source: [The Spriters Resource](https://www.spriters-resource.com/pc_computer/baldisbasicsineducationandlearning/)
- Needed: Baldi idle, Baldi happy, Baldi angry, Baldi catching, character sprites for gallery

### Sounds
- Source: [The Sounds Resource](https://sounds.spriters-resource.com/pc_computer/baldisbasicsineducationandlearning/) and [itch.io all-audio pack](https://ewandoggie.itch.io/baldis-basics-all-audio)
- Needed: Baldi happy voice line, Baldi angry voice line, ruler slap sound, detention sound

---

## Dependencies

```json
{
  "react": "^18",
  "react-dom": "^18",
  "react-router-dom": "^6",
  "framer-motion": "^11",
  "tailwindcss": "^3",
  "vite": "^5"
}
```
