/**
 * Level 1 Game Scene for eTD01
 * - 5 beans, 0.25s spacer
 * - Slow conveyor
 * - Base UV tower (slow fire), upgrade makes it slightly faster
 * - Always shoots closest unless user sets first-in-line or last-in-line
 * - Hooks SpellingPrompt for upgrades
 */

import { SpellingPrompt } from '../spelling/SpellingPrompt.js';

export default class Level1GameScene extends Phaser.Scene {
  constructor() {
    super('Level1GameScene');
    this.beans = [];
    this.towers = [];
    this.spelling = null;
    this.targetingMode = 'closest'; // 'closest' | 'first' | 'last'
    this.uvFireRate = 1200; // ms, slow base
    this.upgraded = false;
  }

  preload() {
    // Placeholder assets – replace with real block sprites later
    this.load.image('bean', 'assets/sprites/block/block_lima_beans.png');
    this.load.image('uv', 'assets/sprites/block/block_cat_uv.png');
    this.load.image('conveyor', 'assets/sprites/block/block_conveyor_straight.png');
  }

  create() {
    const { width, height } = this.scale;

    // Simple conveyor path (straight for level 1)
    this.conveyorPath = new Phaser.Curves.Line(
      new Phaser.Math.Vector2(50, height / 2),
      new Phaser.Math.Vector2(width - 50, height / 2)
    );

    // Draw conveyor visual
    for (let x = 50; x < width - 50; x += 64) {
      this.add.image(x, height / 2, 'conveyor').setDisplaySize(64, 64);
    }

    // Spawn 5 beans with 250ms spacer
    this.time.addEvent({
      delay: 250,
      callback: this.spawnBean,
      callbackScope: this,
      repeat: 4
    });

    // Place one base UV tower next to conveyor
    this.placeUVTower(width / 2, height / 2 - 80);

    // Spelling system
    this.spelling = new SpellingPrompt(this);
    this.events.on('spelling-complete', this.onSpellingComplete, this);

    // Targeting mode buttons
    this.createTargetingButtons();

    // Trigger first spelling prompt after a short delay
    this.time.delayedCall(2000, () => this.spelling.show());
  }

  spawnBean() {
    const bean = this.add.follower(this.conveyorPath, 50, this.scale.height / 2, 'bean');
    bean.setDisplaySize(48, 48);
    bean.startFollow({
      duration: 18000, // slow travel
      rotateToPath: false,
      onComplete: () => {
        bean.destroy();
        this.beans = this.beans.filter(b => b !== bean);
        // Fail sound would play here if still contaminated
      }
    });
    bean.contamination = 5;
    this.beans.push(bean);
  }

  placeUVTower(x, y) {
    const tower = this.add.image(x, y, 'uv').setDisplaySize(64, 64);
    tower.fireRate = this.uvFireRate;
    tower.lastFired = 0;
    this.towers.push(tower);

    // Fire loop
    this.time.addEvent({
      delay: 100,
      loop: true,
      callback: () => this.tryFire(tower)
    });
  }

  tryFire(tower) {
    const now = this.time.now;
    if (now - tower.lastFired < tower.fireRate) return;

    const target = this.getTarget();
    if (!target) return;

    tower.lastFired = now;
    // Simple visual beam
    const beam = this.add.line(0, 0, tower.x, tower.y, target.x, target.y, 0xaaffff, 0.8);
    this.time.delayedCall(120, () => beam.destroy());

    target.contamination -= 1;
    if (target.contamination <= 0) {
      // Success
      this.sound?.play?.('success_wow', { volume: 0.4 });
      target.destroy();
      this.beans = this.beans.filter(b => b !== target);
    }
  }

  getTarget() {
    if (!this.beans.length) return null;

    if (this.targetingMode === 'first') {
      return this.beans.reduce((a, b) => (a.x > b.x ? a : b)); // furthest along path
    }
    if (this.targetingMode === 'last') {
      return this.beans.reduce((a, b) => (a.x < b.x ? a : b)); // earliest on path
    }
    // closest to tower (default)
    const tower = this.towers[0];
    return this.beans.reduce((closest, bean) => {
      const d1 = Phaser.Math.Distance.Between(tower.x, tower.y, closest.x, closest.y);
      const d2 = Phaser.Math.Distance.Between(tower.x, tower.y, bean.x, bean.y);
      return d2 < d1 ? bean : closest;
    });
  }

  createTargetingButtons() {
    const modes = ['closest', 'first', 'last'];
    modes.forEach((mode, i) => {
      const btn = this.add.text(20, 40 + i * 30, mode.toUpperCase(), {
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '16px',
        color: '#ffffff',
        backgroundColor: '#0a3d2e'
      }).setPadding(6).setInteractive();

      btn.on('pointerdown', () => {
        this.targetingMode = mode;
        btn.setColor('#aaffcc');
      });
    });
  }

  onSpellingComplete({ correct }) {
    if (correct && !this.upgraded) {
      this.upgraded = true;
      this.uvFireRate = 800; // slightly faster
      this.towers.forEach(t => t.fireRate = this.uvFireRate);
      // Could also reduce hits needed here
    } else if (!correct) {
      // Lose one bean
      if (this.beans.length) {
        const lost = this.beans.shift();
        lost.destroy();
      }
      // New word 4 ms later
      this.time.delayedCall(4, () => this.spelling.show());
    }
  }

  update() {
    // Beans and towers update via their own timers / followers
  }
}
