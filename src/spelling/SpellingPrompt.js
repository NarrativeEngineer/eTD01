/**
 * SpellingPrompt - Phaser 3 drop-in for eTD01
 * Orbitron white text on 70% transparent dark green panel.
 * Flashes word 3 times, then accepts keyboard input.
 * Loads words from assets/words/eowl_10max.json
 *
 * Usage:
 *   this.spelling = new SpellingPrompt(this);
 *   this.spelling.show(); // or this.spelling.showWord('BEAM');
 */

export class SpellingPrompt {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.options = {
      charLimit: 10,
      flashCount: 3,
      flashInterval: 400,
      cooldown: 2500,
      panelWidth: 420,
      panelHeight: 160,
      ...options
    };

    this.container = null;
    this.wordText = null;
    this.inputText = null;
    this.currentWord = '';
    this.typed = '';
    this.active = false;
    this.words = [];
    this.cooldownTimer = null;

    this._loadWords();
  }

  async _loadWords() {
    try {
      const response = await fetch('assets/words/eowl_10max.json');
      this.words = await response.json();
    } catch (e) {
      console.warn('EOWL word bank not found, using fallback');
      this.words = ['BEAM', 'GLOW', 'WASH', 'MIST', 'SLOW', 'HEAT', 'CLEAN', 'FRESH', 'POWER'];
    }
  }

  show(word = null) {
    if (this.active) return;
    this.currentWord = (word || this._randomWord()).toUpperCase().slice(0, this.options.charLimit);
    this.typed = '';
    this.active = true;
    this._createUI();
    this._flashThenInput();
  }

  showWord(word) {
    this.show(word);
  }

  _randomWord() {
    if (!this.words.length) return 'BEAM';
    return this.words[Math.floor(Math.random() * this.words.length)];
  }

  _createUI() {
    if (this.container) this.container.destroy();

    const { width, height } = this.scene.scale;
    const cx = width / 2;
    const cy = height * 0.35;

    this.container = this.scene.add.container(cx, cy);

    // 70% transparent dark green panel
    const bg = this.scene.add.rectangle(
      0, 0,
      this.options.panelWidth,
      this.options.panelHeight,
      0x0a3d2e,
      0.7
    );
    bg.setStrokeStyle(2, 0xffffff, 0.3);

    this.wordText = this.scene.add.text(0, -30, '', {
      fontFamily: '"Orbitron", sans-serif',
      fontSize: '48px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);

    this.inputText = this.scene.add.text(0, 30, '', {
      fontFamily: '"Orbitron", sans-serif',
      fontSize: '32px',
      color: '#aaffcc',
      align: 'center'
    }).setOrigin(0.5);

    this.container.add([bg, this.wordText, this.inputText]);
    this.container.setDepth(1000);
  }

  _flashThenInput() {
    let flashes = 0;
    const flash = () => {
      this.wordText.setText(this.currentWord);
      this.scene.time.delayedCall(this.options.flashInterval / 2, () => {
        this.wordText.setText('');
        flashes++;
        if (flashes < this.options.flashCount) {
          this.scene.time.delayedCall(this.options.flashInterval / 2, flash);
        } else {
          this._startInput();
        }
      });
    };
    flash();
  }

  _startInput() {
    this.wordText.setText(this.currentWord);
    this.inputText.setText('_');

    this._keyHandler = (event) => {
      if (!this.active) return;
      if (event.key === 'Backspace') {
        this.typed = this.typed.slice(0, -1);
      } else if (event.key === 'Enter') {
        this._checkAnswer();
      } else if (/^[a-zA-Z]$/.test(event.key) && this.typed.length < this.options.charLimit) {
        this.typed += event.key.toUpperCase();
      }
      this.inputText.setText(this.typed + '_');
    };

    this.scene.input.keyboard.on('keydown', this._keyHandler);
  }

  _checkAnswer() {
    const correct = this.typed === this.currentWord;
    this.scene.events.emit('spelling-complete', {
      word: this.currentWord,
      typed: this.typed,
      correct
    });

    this.inputText.setText(correct ? 'CORRECT!' : 'TRY AGAIN');
    this.inputText.setColor(correct ? '#66ff99' : '#ff6666');

    this.scene.time.delayedCall(800, () => this._hide());
  }

  _hide() {
    this.active = false;
    if (this._keyHandler) {
      this.scene.input.keyboard.off('keydown', this._keyHandler);
    }
    if (this.container) {
      this.container.destroy();
      this.container = null;
    }
    // Cooldown
    this.cooldownTimer = this.scene.time.delayedCall(this.options.cooldown, () => {
      this.scene.events.emit('spelling-ready');
    });
  }

  destroy() {
    if (this.container) this.container.destroy();
    if (this._keyHandler) this.scene.input.keyboard.off('keydown', this._keyHandler);
  }
}
