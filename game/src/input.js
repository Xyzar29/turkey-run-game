// Gobble Dash — input.
// One clear job: turn keyboard, mouse and touch into one small set of
// edge-triggered actions the game loop can read once per frame.

export class Input {
  constructor(canvas) {
    this.jumpQueued = false;
    this.slideHeld = false;
    this.confirmQueued = false;
    this.pauseQueued = false;
    this.muteQueued = false;
    this.clickX = 0;
    this.clickY = 0;
    this.clickQueued = false;
    this._slideKeys = new Set();

    window.addEventListener('keydown', (event) => {
      if (event.repeat) return;
      if (event.code === 'Space' || event.code === 'ArrowUp' || event.code === 'KeyW') {
        event.preventDefault();
        this.jumpQueued = true;
        this.confirmQueued = true;
      } else if (event.code === 'ArrowDown' || event.code === 'KeyS') {
        event.preventDefault();
        this._slideKeys.add(event.code);
        this.slideHeld = true;
      } else if (event.code === 'Enter') {
        this.confirmQueued = true;
      } else if (event.code === 'KeyP' || event.code === 'Escape') {
        this.pauseQueued = true;
      } else if (event.code === 'KeyM') {
        this.muteQueued = true;
      }
    });

    window.addEventListener('keyup', (event) => {
      if (event.code === 'ArrowDown' || event.code === 'KeyS') {
        this._slideKeys.delete(event.code);
        if (this._slideKeys.size === 0) this.slideHeld = false;
      }
    });

    const pointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      this.clickX = (event.clientX - rect.left) * scaleX;
      this.clickY = (event.clientY - rect.top) * scaleY;
      this.clickQueued = true;
      // A mouse click never counts as a keyboard confirm: the buttons
      // below handle it, so starting never also fires a jump.
    };
    canvas.addEventListener('pointerdown', pointer);
  }

  // Read and clear one frame's worth of edges. Call once per frame.
  consume() {
    const actions = {
      jump: this.jumpQueued,
      slideHeld: this.slideHeld,
      confirm: this.confirmQueued,
      pause: this.pauseQueued,
      mute: this.muteQueued,
      click: this.clickQueued,
      clickX: this.clickX,
      clickY: this.clickY,
    };
    this.jumpQueued = false;
    this.confirmQueued = false;
    this.pauseQueued = false;
    this.muteQueued = false;
    this.clickQueued = false;
    return actions;
  }
}
