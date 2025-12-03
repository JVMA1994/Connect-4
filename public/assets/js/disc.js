class Disc {
    constructor(color) {
        this.y = -35;
        this.color = color;
    }

    draw(x){

        CTX.globalCompositeOperation = 'destination-over';

        CTX.beginPath();
        CTX.fillStyle = this.color;
        CTX.arc(x, this.y, DISC_RADIUS, 0, Math.PI * 2);
        CTX.fill();

        CTX.globalCompositeOperation = 'source-over';
    }

    update(x){
        this.y += GRAVITY;
        this.draw(x);
    }
}