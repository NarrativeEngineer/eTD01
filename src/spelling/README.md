# Spelling Prompt (Phaser 3)

Drop-in component for the eTD01 spelling upgrade system.

## Features
- Loads randomized words from `assets/words/eowl_10max.json`
- Orbitron white text
- 70% transparent dark green panel
- Flashes the word 3 times
- Keyboard input (letters, backspace, enter)
- Emits `spelling-complete` and `spelling-ready` events

## Usage
```js
import { SpellingPrompt } from './spelling/SpellingPrompt.js';

// In your scene
this.spelling = new SpellingPrompt(this);
this.spelling.show(); // random word
// or
this.spelling.showWord('BEAM');

this.events.on('spelling-complete', ({ word, typed, correct }) => {
  if (correct) {
    // apply upgrade
  }
});
```

## Font
Load Orbitron via Google Fonts or local:
```html
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500&display=swap" rel="stylesheet">
```
