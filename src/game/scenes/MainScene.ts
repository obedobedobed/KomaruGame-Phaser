import { Scene } from "phaser";
import { Player } from "../player";
import { Coin } from "../coin";

export class MainScene extends Scene {
    private player!: Player;
    private coins: Coin[] = [];
    private ground!: Phaser.GameObjects.Rectangle;
    private coinsCount = 0;
    private coinsCountText: Phaser.GameObjects.Text;
    private button!: Phaser.GameObjects.Rectangle;
    private gameEndBackground!: Phaser.GameObjects.Rectangle;
    private gameEndText!: Phaser.GameObjects.Text;
    private gameEnd = false;

    constructor() {
        super('MainScene');
    }

    preload() {
        this.load.spritesheet('player', 'assets/player.png', { frameWidth: 290, frameHeight: 290 });
        this.load.image('coin', 'assets/coin.png');
    }

    create() {
        const { width, height } = this.scale;

        const player = this.add.sprite(0, 200, 'player');
        this.physics.add.existing(player);
        this.player = new Player(player, this.input.keyboard as Phaser.Input.Keyboard.KeyboardPlugin);
        this.player.getObj().setDepth(10);

        this.ground = this.add.rectangle(0, 0, 1200, 1200, 0x02b405);
        this.ground.setDepth(-10);

        this.button = this.add.rectangle(0, 0, 100, 100, 0xffffff);
        this.physics.add.existing(this.button);
        this.button.setDepth(-1);

        this.add.text(0, -100, 'Collect 10 coins\nand stand on this button', { fontSize: '36px', color: '#173800' }).setOrigin(0.5);

        let coinMin = -550;
        let coinMax = 550;

        for (let i = 0; i < 15; i++) {
            let coin = this.add.sprite(Phaser.Math.RND.between(coinMin, coinMax), Phaser.Math.RND.between(coinMin, coinMax), 'coin');
            this.physics.add.existing(coin);
            this.coins.push(new Coin(coin));
            this.physics.add.overlap(this.player.getObj().body as Phaser.Physics.Arcade.Body, coin, () => {
                this.coinsCount++;
                coin.destroy();
            });
        }

        let coinUI = this.add.sprite(170, 150, 'coin');
        coinUI.setScrollFactor(0);
        coinUI.setScale(0.1);

        this.coinsCountText = this.add.text(220, 120, `Coins: ${this.coinsCount}`, { fontSize: '48px', color: '#ffffff' });
        this.coinsCountText.setScrollFactor(0);

        this.gameEndBackground = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);
        this.gameEndBackground.setScrollFactor(0);
        this.gameEndBackground.setVisible(false);
        this.gameEndBackground.setDepth(20);

        this.gameEndText = this.add.text(width / 2, height / 2, `GG!`, { fontSize: '48px', color: '#ffffff' }).setOrigin(0.5);
        this.gameEndText.setScrollFactor(0);
        this.gameEndText.setVisible(false);
        this.gameEndText.setDepth(20);

        this.anims.create({
            key: 'player-idle',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 0 }),
            frameRate: 1,
            repeat: -1
        });

        this.anims.create({
            key: 'player-run',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 1 }),
            frameRate: 4,
            repeat: -1
        });

        this.cameras.main.startFollow(this.player.getObj());
    }

    update(time: number, delta: number): void {
        if (!this.gameEnd) {
            this.player.update();
            for (let coin of this.coins) {
                coin.update(delta);
            }
            this.coinsCountText.text = `Coins: ${this.coinsCount}`;
        }

        const overlap = this.physics.overlap(this.player.getObj(), this.button);
        if (overlap) {
            if (this.coinsCount >= 10) {
                this.button.fillColor = 0x84ff00;
                this.gameEndBackground.setVisible(true);
                this.gameEndText.setVisible(true);
                this.gameEnd = true;
                (this.player.getObj().body as Phaser.Physics.Arcade.Body).setVelocity(0);
            } else {
                this.button.fillColor = 0xff0000;
            }
        } else {
            this.button.fillColor = 0xffffff;
        }
    }
}