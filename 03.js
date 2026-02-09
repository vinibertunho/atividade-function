const carro = {
    marca: "Toyota",
    exibirMarca: function() {
        console.log("A marca do carro é: " + this.marca);
    }
};

carro.exibirMarca(); // Exibe: "A marca do carro é: Toyota"
