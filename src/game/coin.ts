export class Coin {
    private obj!: Phaser.GameObjects.Sprite;
    private startY = 0;
    private maxMove = 20;
    private moveDown = true;
    private speed!: number;

    constructor(obj: Phaser.GameObjects.Sprite) {
        this.obj = obj;
        this.startY = this.obj.y;
        this.speed = Phaser.Math.RND.between(2, 5);

        this.obj.setScale(0.1);
    }

    update(delta: number) {
        if (this.obj.y <= this.startY) {
            this.moveDown = true;
        } else if (this.obj.y >= this.startY + this.maxMove) {
            this.moveDown = false;
        }

        if (this.moveDown) {
            this.obj.y += this.speed * delta / 100;
        } else {
            this.obj.y -= this.speed * delta / 100;
        }
    }
}