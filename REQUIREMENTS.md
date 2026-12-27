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
Each near-expiry food has a **contamination base value**. Towers deliver treatment hits or effects to reduce contamination to zero. Levels do **not** map 1:1 to towers — combinations of towers are expected and encouraged. Higher contamination bands unlock stronger towers while keeping parity so the player always has a viable path.

**Starting setup (parity level 1):**
- Initial tower: simple **UV Irradiation Beams** (single-target, direct hits).
- Starter food: **Dried Lima Beans** (contamination 5). Needs 5 UV hits; spelling upgrade reduces to 2 hits.

**Food List (contamination base values — higher = more contaminated / harder):**
| Food | Contamination | Notes / Preferred Treatment Style |
|------|---------------|-----------------------------------|
| Dried Lima Beans | 5 | Starter. Low risk. Pure UV hits. |
| Fried Shallots | 8 | Light oil residue. UV + light slow helps. |
| Natto Instant Noodle | 12 | Sticky, fermented. Benefits from slow + DoT. |
| Powdered Spicy Eggs | 15 | Fine powder, airborne risk. AoE splash useful. |
| Marmite flavoured Ancient Grains Crackers | 18 | Dense, sticky. Slow + multiple hits. |
| Desiccated Coconut Protein Powder mix | 22 | Dry powder, clumps. AoE + DoT combo. |
| Freeze dried kimchi | 28 | High fermentation risk. Strong DoT + slow. |
| Sealed Milk powder left in the sun | 35 | Heat-damaged, high bacterial risk. Needs multi-tower combo. |
| Vegan Coffee Half and Half | 42 | Emulsion, separates easily. Full combo (slow + AoE + DoT). |

**Tower List (base + upgrade effects via spelling):**
| Tower | Base Effect | Upgrade Effects (spelling) | Best Against |
|-------|-------------|----------------------------|--------------|
| UV Irradiation Beams | Single-target hits | Reduce required hits (5→2), faster fire rate | Low contamination (Lima Beans, Shallots) |
| Microwave | Medium single-target damage | Damage-over-time residual heat | Medium sticky/fermented (Natto, Crackers) |
| Sonic Wave | Hits + brief slow | Stronger slow (longer travel time) | Anything that benefits from extra treatment window |
| Disinfect Spray | Moderate hits | DoT lingering mist | Medium-high contamination |
| Power Wash (Water Gun) | Single-target wash | **AoE splash** (hits nearby foods) | Powdery / clumping items (Spicy Eggs, Coconut mix) |
| UV + Sonic Combo Station | (Unlock later) | Combines hit + strong slow | High contamination |
| Full Sanitation Array | (Unlock later) | Slow + DoT + small AoE | Highest contamination (Milk powder, Vegan Coffee) |

**Parity & Combination Rules:**
- Available towers always cover the current contamination band.
- Players are expected to mix towers (e.g. Sonic Wave slow + UV hits, or Power Wash AoE + Microwave DoT).
- Spelling upgrades unlock or strengthen special effects (slow, DoT, AoE splash).
- Higher levels introduce foods with higher contamination that reward multi-tower setups rather than a single super-tower.

### Spelling Upgrade System
- Words must be **readable on screen**.
- Word **flashes three times**.
- Player gets a chance to spell it correctly.
- Correct spelling upgrades a tower (fewer hits, unlocks slow/DoT/AoE, or new tower type).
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
2. Implement dried lima beans + UV beam (5→2 hits) as the first playable loop.
3. Add the food contamination table and tower effect system (slow, DoT, AoE).
4. Build the on-screen word flash (3×) + spelling input system with cooldown.
5. Add trading system for conveyor upgrades, expanded slots, and solar battery upkeep.
6. Add pet selection and buff system.
7. Integrate Google auth + score persistence.
8. Prototype cooking goal for self + pets.

---
*Updated with full food list, tower combinations, and upgrade effects (slow / DoT / AoE).*
