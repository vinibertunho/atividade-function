function Relogio() {
    this.segundos = 0;
    const self = this;

    setInterval(function() {
        self.segundos++;
        console.log("Segundos passados: " + self.segundos);
    }, 1000);
}

const meuRelogio = new Relogio();