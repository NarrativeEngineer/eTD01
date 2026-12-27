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

### Treatment Towers (upgradable)
- Basic Irradiator
- UV Treatment
- Microwave
- Sonic Wave
- Disinfect Spray
- Wash Station (water gun)
- Further upgrades via spelling

### Spelling Upgrade System
- Words must be **readable on screen**.
- Word **flashes three times**.
- Player gets a chance to spell it correctly.
- Correct spelling upgrades a tower or unlocks a new treatment type.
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
2. Implement grocery batch types and treatment tower visuals/logic.
3. Build the on-screen word flash (3×) + spelling input system with cooldown.
4. Add trading system for conveyor upgrades, expanded slots, and solar battery upkeep.
5. Add pet selection and buff system.
6. Integrate Google auth + score persistence.
7. Prototype cooking goal for self + pets.

---
*Updated with batch deliveries, trading, and solar battery upkeep.*
