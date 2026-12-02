export class Player {
    private obj!: Phaser.GameObjects.Sprite;
    private phys!: Phaser.Physics.Arcade.Body;
    private keys!: {
        W: Phaser.Input.Keyboard.Key,
        A: Phaser.Input.Keyboard.Key,
        S: Phaser.Input.Keyboard.Key,
        D: Phaser.Input.Keyboard.Key,
    };

    private speed = 200;

    constructor(obj: Phaser.GameObjects.Sprite, keyboard: Phaser.Input.Keyboard.KeyboardPlugin) {
        this.obj = obj;
        this.phys = obj.body as Phaser.Physics.Arcade.Body;
        this.keys = keyboard.addKeys('W,A,S,D') as typeof this.keys;

        this.obj.setScale(0.35);
    }

    update() {
        this.phys.setVelocity(0);

        if (this.keys.D.isDown) {
            this.phys.setVelocityX(this.speed);
            this.obj.flipX = false;
        }
        if (this.keys.A.isDown) {
            this.phys.setVelocityX(-this.speed);
            this.obj.flipX = true;
        }
        if (this.keys.W.isDown) {
            this.phys.setVelocityY(-this.speed);
        }
        if (this.keys.S.isDown) {
            this.phys.setVelocityY(this.speed);
        }

        if (this.phys.velocity.x != 0 || this.phys.velocity.y != 0) {
            this.obj.play('player-run', true);
        } else {
            this.obj.play('player-idle', true);
        }
    }

    getObj(): Phaser.GameObjects.Sprite {
        return this.obj;
    }
}