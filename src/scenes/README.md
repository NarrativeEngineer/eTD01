# Level 1 Game Scene

Drop-in Phaser scene that implements the Level 1 loop:

- Spawns **5 beans** with a **250 ms** spacer
- Slow conveyor travel (18 s across)
- Base **UV tower** (slow fire rate 1200 ms)
- Spelling upgrade makes the tower **slightly faster** (800 ms)
- Targeting: always **closest** by default; player can switch to **first-in-line** or **last-in-line**

## Usage
```js
import Level1GameScene from './scenes/Level1GameScene.js';

const game = new Phaser.Game({
  // ...config
  scene: [Level1GameScene]
});
```

Requires:
- Orbitron font loaded
- Block sprites at the paths referenced in preload()
- SpellingPrompt.js
