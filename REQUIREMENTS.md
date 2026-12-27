# eTD01 - Requirements (Refined)

## Project Overview
**Working Title:** eTD01 – Expiry Mart Defense  
**Genre:** Tower Defense Spelling Game  
**Audience:** 10-12 year olds  
**Art Style:** Derpy Kawaiicore Hygge Cozy (sunset cell-shaded)  
**Base Code:** Forked Phaser 3 MIT tower defense from [NarrativeEngineer/tower-defense](https://github.com/NarrativeEngineer/tower-defense) (original: SerhiiChoGames/tower-defense)

## Refined Premise
You run a small end-of-world **E-Mart**. Opportunistic grocery deliveries (near-expiry produce, dairy, meat, canned goods) arrive in **batches**. You must “acquire” them by treating/irradiating them with towers before they spoil and **infect your existing stock**, making it unusable.

Successful treatment turns items into usable (tradeable) stock or cooking ingredients for you and your pets.

## Core Mechanics

### Batch Deliveries
- Groceries arrive in discrete **batches** (waves).
- Successfully treated groceries become **tradeable stock**.
- Failure to treat a batch item in time infects existing stock (resource/score/pet happiness loss).

### Map & Placement (Dynamic per Level)
- Empty timber-tiled processing floor (scuffed, sunset cell-shaded) serves as the base.
- **Conveyor belts are dynamic per level** — not fixed. Start with basic straight conveyor belt segments each level.
- **Tower placement is free** as long as the tower is placed next to a conveyor belt.
- Food delivery by bot is overlaid later in a designated staging area.
- Modular empty floor assets generated for overlays (see assets/ folder).
- Map uses **compact top-down block sprites** (one grid cell, ~128x128) for mobile performance.

### Conveyor Belt Modifiers
- Basic straight conveyor each level.
- Conveyor belt segment modifiers (faster speed, better sorting, extra processing time, etc.) can be won with the same correct spelling mechanism as tower upgrades.
- These modifiers are introduced after level 3.

### Trading & Upgrades
- Spend treated stock to purchase:
  - Conveyor belt upgrades (or use spelling modifiers)
  - Expanded slots (more tower placement spaces or storage capacity)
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
| Warhead Extreme Sour Doomsday Candies | 26 | Extreme sour. DoT + AoE helpful. High kid appeal. |
| Freeze dried kimchi | 28 | High fermentation risk. Strong DoT + slow. |
| Sealed Milk powder left in the sun | 35 | Heat-damaged, high bacterial risk. Needs multi-tower combo. |
| Vegan Coffee Half and Half | 42 | Emulsion, separates easily. Full combo (slow + AoE + DoT). |
| Retort vacuum sealed mozzarella pizza | 55 | High value drop. Very high contamination. Full multi-tower required. |

**Tower List (base + upgrade effects via spelling):**
| Tower | Base Effect | Upgrade Effects (spelling) | Best Against |
|-------|-------------|----------------------------|--------------|
| UV Irradiation Beams | Single-target hits | Reduce required hits (5→2), faster fire rate | Low contamination (Lima Beans, Shallots) |
| Microwave | Medium single-target damage | Damage-over-time residual heat | Medium sticky/fermented (Natto, Crackers) |
| Sonic Wave | Hits + brief slow | Stronger slow (longer travel time) | Anything that benefits from extra treatment window |
| Disinfect Spray | Moderate hits | DoT lingering mist | Medium-high contamination |
| Power Wash (Water Gun) | Single-target wash | **AoE splash** (hits nearby foods) | Powdery / clumping items (Spicy Eggs, Coconut mix) |
| UV + Sonic Combo Station | (Unlock later) | Combines hit + strong slow | High contamination |
| Full Sanitation Array | (Unlock later) | Slow + DoT + small AoE | Highest contamination (Milk powder, Vegan Coffee, Pizza) |

**Tower Themes & Personalities (cat / dog / fungal):**
Towers are themed around cats, dogs, and fungi with distinct personalities. Each variant has a base state + two upgraded states (visual and mechanical).

- **Cat UV Irradiation** (sleepy curious cat): Base single-target beams → Up1 brighter lens/whiskers → Up2 dual beams / antenna ears. Personality: curious, a bit lazy until upgraded.
- **Dog Power Wash** (loyal energetic dog): Base water gun → Up1 wider nozzle → Up2 dual nozzles / spinning ears (stronger AoE). Personality: loyal, enthusiastic, loves splash.
- **Fungal Disinfect Spray** (calm spore fungi): Base mushroom sprayer → Up1 extra mist ports → Up2 bigger cap + multi-nozzle (stronger DoT mist). Personality: calm, quietly effective.
- **Louis Pasteur** (special French cat scientist): Tiny mustache, laughs “honhonhon”. UV or spray hybrid personality tower. Extra flair on correct spelling.

**Parity & Combination Rules:**
- Available towers always cover the current contamination band.
- Players are expected to mix towers (e.g. Sonic Wave slow + UV hits, or Power Wash AoE + Microwave DoT).
- Spelling upgrades unlock or strengthen special effects (slow, DoT, AoE splash) and advance the visual state.
- Higher levels introduce foods with higher contamination that reward multi-tower setups rather than a single super-tower.

### Spelling Upgrade System
- Words must be **readable and typeable on screen**.
- **Character limit:** 10 characters maximum (ensures full visibility and easy typing on mobile).
- **Font:** Orbitron (free via Google Fonts, SIL Open Font License). Consistent across all spelling prompts.
- **Typeface:** White.
- **Background:** 70% transparent dark green panel for high contrast.
- Word **flashes three times**, then the player gets a chance to spell it correctly.
- Correct spelling upgrades a tower (fewer hits, unlocks slow/DoT/AoE, advances to next visual state, or new tower type) **or** unlocks conveyor belt segment modifiers (after level 3).
- Cooldown before the next word appears.

**Starter Word List (≤10 letters):**
| Word | Length | Effect |
|------|--------|--------|
| BEAM | 4 | UV tower: reduce required hits (5→2) |
| GLOW | 4 | UV tower: faster fire rate |
| WASH | 4 | Power Wash: unlock AoE splash |
| MIST | 4 | Disinfect Spray: unlock lingering DoT |
| SLOW | 4 | Sonic Wave: stronger slow |
| HEAT | 4 | Microwave: residual heat DoT |
| CLEAN | 5 | General tower efficiency boost |
| FRESH | 5 | Extra stock protection |
| POWER | 5 | Solar battery cost reduction |
| SPEED | 5 | Conveyor speed modifier (after level 3) |
| SORT | 4 | Conveyor sorting modifier (after level 3) |
| EXTRA | 5 | Conveyor extra processing time (after level 3) |
| SAFE | 4 | Stock infection resistance |
| PURE | 4 | Louis Pasteur special flair |
| CAT | 3 | Pet-related buff window |
| DOG | 3 | Pet-related buff window |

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

### Manual / Codex
- Player can look up details, stats, and backstory for each tower, food, and pet.
- Uses the larger detailed generated assets (not the block map sprites).
- Includes personality notes (e.g. Louis Pasteur honhonhon), contamination values, upgrade effects, and short flavor text.

## Design Constraints
- Derpy kawaiicore hygge cozy aesthetic (cute, silly, exaggerated, age-appropriate, sunset cell-shaded).
- Free-form and/or Q/A interaction style.
- Educational spelling + definitions component.
- Web-hostable (Phaser 3 + Vite).
- Mobile-friendly: map uses compact top-down block sprites only.
- Spelling UI: Orbitron, white text, 70% transparent dark green background, ≤10 characters.

## Assets
- **Map (mobile):** Compact top-down block sprites (~128x128, one grid cell) in `assets/sprites/block/` (towers, foods including pizza and Warhead candies, conveyors, bot).
- **Manual / Codex:** Larger detailed PNGs and earlier generated assets for towers (base + upgrades), foods, pets, conveyors, etc. in `assets/sprites/towers/`, `assets/sprites/`, etc.
- Empty modular processing floor for dynamic overlays.
- Animated GIFs for conveyor movement where useful.
- Audio starter in `assets/audio/` (success wow, fail flush, calm theme).

## Next Steps
1. Adapt the forked Phaser base into the eTD01 theme using modular empty floor + block sprites.
2. Implement basic straight conveyor per level + free tower placement next to belt.
3. Implement dried lima beans + UV beam (5→2 hits) as the first playable loop using block cat UV sprite.
4. Build spelling prompt UI (Orbitron, white on 70% transparent dark green, 10-char limit, flash 3×) and wire the starter word list.
5. Add the food contamination table and tower effect system (slow, DoT, AoE).
6. Build simple Manual / Codex screen that pulls detailed assets + backstory/stats.
7. Add trading system for expanded slots and solar battery upkeep.
8. Add pet selection and buff system.
9. Integrate Google auth + score persistence.
10. Prototype cooking goal for self + pets.

---
*Updated with full spelling system specs: 10-character limit, Orbitron white on 70% transparent dark green, and starter word list tied to upgrades.*
