# eTD01 - Requirements (Refined)

## Project Overview
**Working Title:** eTD01 – Expiry Mart Defense  
**Genre:** Tower Defense Spelling Game  
**Audience:** 10-12 year olds  
**Art Style:** Derpy Kawaiicore  
**Base Code:** Forked Phaser 3 MIT tower defense from [NarrativeEngineer/tower-defense](https://github.com/NarrativeEngineer/tower-defense) (original: SerhiiChoGames/tower-defense)

## Refined Premise
You run a small end-of-world **E-Mart**. Opportunistic grocery deliveries (near-expiry produce, dairy, meat, canned goods) arrive in **batches**. You must “acquire” them by treating/irradiating them with towers before they spoil and **infect your existing stock**, making it unusable.

Successful treatment turns items into usable (tradeable) stock or cooking ingredients for you and your pets.

## Core Mechanics

### Batch Deliveries
- Groceries arrive in discrete **batches** (waves).
- Successfully treated groceries become **tradeable stock**.
- Failure to treat a batch item in time infects existing stock (resource/score/pet happiness loss).

### Trading & Upgrades
- Spend treated stock to purchase:
  - **Conveyor belt upgrades** (faster movement, better sorting, extra processing time, etc.)
  - **Expanded slots** (more tower placement spaces or storage capacity)
- A set minimum amount of managed stock must be reserved or spent each cycle to **pay for the solar battery**.
  - Keeps the E-Mart powered.
  - Failure to pay → power loss (slower towers, reduced treatment effectiveness, or increased infection risk).

### Treatment Towers & Contamination
Each near-expiry food has a **contamination base value**. Towers must deliver enough hits/treatment to reduce contamination to zero.

**Starting setup (parity level 1):**
- Initial tower: simple **UV irradiation beams**.
- Initial stock / starter food: **Dried Lima Beans** (low contamination risk, base value requiring a few blasts).
- UV beam needs **5 hits** to fully treat dried lima beans.
- Correct spelling upgrade reduces required hits to **2**.

**Progression rule — Tower / Food Contamination Parity:**
- As levels increase, incoming food has higher contamination base values.
- Higher contamination requires different (or upgraded) towers and more powerful treatment.
- Available towers and food contamination levels stay in **parity** so the player always has a viable treatment path but must upgrade to keep up.

**Planned tower progression (examples):**
- Level 1: UV Irradiation beams (dried lima beans, 5 → 2 hits)
- Later: Microwave, Sonic Wave, Disinfect Spray, Wash Station (water gun), etc.
- Each new tower type handles higher contamination bands; spelling upgrades improve efficiency (fewer hits, faster beams, wider coverage).

### Spelling Upgrade System
- Words must be **readable on screen**.
- Word **flashes three times**.
- Player gets a chance to spell it correctly.
- Correct spelling upgrades a tower (e.g. reduces required hits) or unlocks a new treatment type.
- Cooldown before the next word appears.

### Pets
- Real cat and dog breeds with distinct personalities.
- Examples:
  - Cats: Siamese (curious), Maine Coon (sturdy), British Shorthair (calm), Abyssinian (energetic)
  - Dogs: Labrador (loyal), Border Collie (smart), French Bulldog (derpy), Golden Retriever (helpful)
- Each pet grants different buffs (cooldown reduction, stock protection, longer spelling windows, resource bonuses, etc.).
- Player selects one cat + one dog at start (or unlocks more).

### Scoring & Persistence
- Score from treated items, meals cooked, stock saved, batches survived, and solar battery payments made.
- Google account login to save sessions, pet choices, progress, and high scores.

## Design Constraints
- Derpy kawaiicore aesthetic (cute, silly, exaggerated, age-appropriate).
- Free-form and/or Q/A interaction style.
- Educational spelling + definitions component.
- Web-hostable (Phaser 3 + Vite).

## Next Steps
1. Adapt the forked Phaser base into the eTD01 theme.
2. Implement dried lima beans as starter food + simple UV irradiation tower (5 hits → 2 hits via spelling).
3. Define contamination base values per food type and enforce tower/food parity by level.
4. Build the on-screen word flash (3×) + spelling input system with cooldown.
5. Add trading system for conveyor upgrades, expanded slots, and solar battery upkeep.
6. Add pet selection and buff system.
7. Integrate Google auth + score persistence.
8. Prototype cooking goal for self + pets.

---
*Updated with initial UV tower, dried lima beans, contamination values, and tower-food parity.*
