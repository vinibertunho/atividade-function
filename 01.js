const calculadora = {
    valor: 55,
    adicionar: function(num) {
        this.valor += num;
    }
};

calculadora.adicionar(10);
console.log(calculadora.valor); // Deve exibir: 10