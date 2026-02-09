
const petCorrigido = {
    nome: "Rex",
    latir: function() {
        const self = this; // Armazena o valor de 'this' em 'self'
        setTimeout(function() {
            console.log(self.nome + " latia: Au Au!"); // Usa 'self' para acessar o nome
        }, 1000);
    }
};

petCorrigido.latir(); // Deve exibir: "Rex latia: Au Au!" após 1 segundo