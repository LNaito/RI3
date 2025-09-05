class Cliente {
    #cpf
    constructor(nome, cpf, endereco) {
        this.nome = nome
        this.endereco = endereco
        this.telefones = new Set()
        this.#cpf = cpf

        this.pegarNome = function () {
            return this.nome
        }

        this.pegarTelefone = function() {
            return this.telefones
        }

        this.pegarEndereco = function(){
            return this.endereco
        }

        this.pegarCPF = function(){
            return this.#cpf
        }

        this.colocaNome = function (nome) {
            this.nome = nome;
        }

        this.colocaCPF = function (cpf) {
            this.#cpf = cpf;
        }

    // Caixa alta e baixa

        this.nomeUpper = function () {
            return this.nome.toUpperCase()
        }

        this.nomeLower = function (){
            return this.nome.toLowerCase()
        }

        Object.defineProperty(this, "detalhes", {
        get: function () {
        return `
        ---------------------
        Nome: ${this.nome}
        Estado: ${this.endereco.estado} Cidade: ${this.endereco.cidade} Rua: ${this.endereco.rua} Numero: ${this.endereco.numeroCasa}
        Telefones: 
        ${[...this.telefones].map(t => t.completo).join("\n")}
        ---------------------
        `
        ;
            },
        })
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd
        this.numero = numero

        this.pegarDDD = function(){
            return this.ddd
        }

        this.pegarNumero = function(){
            return this.numero
        }

        this.colocaDDD = function (ddd) {
            this.ddd = ddd
        }

        this.colocaNumero = function (numero) {
            this.numero = numero
        }

        Object.defineProperty(this, "completo", {
        get: function () {
        return `
        ddd: ${this.ddd} numero: ${this.numero}
        `;
            },
        })
    }
}

class Endereco {
    constructor(estado, cidade, rua, numeroCasa){
        this.estado = estado
        this.cidade = cidade
        this.rua = rua
        this.numeroCasa = numeroCasa

        this.pegarRua = function(){
            return this.rua
        }

        this.pegarnumCasa = function(){
            return this.numeroCasa
        }

        this.pegarCidade = function() {
            return this.cidade
        }

        this.pegarEstado = function(){
            return this.estado
        }

        this.colocaRua = function(rua){
            this.rua = rua
        }

        this.colocanumCasa = function(numeroCasa){
            this.numeroCasa = numeroCasa
        }

        this.colocaCidade = function(cidade){
            this.cidade = cidade
        }

        this.colocaEstado = function(estado){
            this.estado = estado
        }

    // Caixa alta e baixa

        this.ruaUpper = function() {
            return this.rua.toUpperCase()
        }

        this.ruaLower = function() {
            return this.rua.toLowerCase()
        }

        this.estadoUpper = function () {
            return this.estado.toUpperCase()
        }

        this.estadoLower = function () {
            return this.estado.toLowerCase()
        }

        this.cidadeUpper = function () {
            return this.cidade.toUpperCase()
        }

        this.cidadeLower = function () {
            return this.cidade.toLowerCase()
        }
    }
}

class Empresa {
    #cnpj
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.endereco
        this.nomeFantasia = nomeFantasia
        this.razaoSocial = razaoSocial
        this.#cnpj = cnpj
        this.clientes = new Set()
        this.telefones = new Set()

        this.pegarNomeFantasia = function(){
            return this.nomeFantasia
        }

        this.pegarRazaoSocial = function(){
            return this.razaoSocial
        }

        this.pegarCNPJ = function(){
            return this.#cnpj
        }

        this.pegarEndereco = function(){
            return this.endereco
        }

        this.pegarCliente = function(){
            return this.clientes
        }

        this.pegarTelefone = function(){
            return this.telefones
        }

        this.colocaCNPJ = function(cnpj){
            this.#cnpj = cnpj
        }

        this.colocaNomeFantasia = function(nomeFantasia){
            this.nomeFantasia = nomeFantasia
        }

        this.colocaRazao = function(razaoSocial){
            this.razaoSocial = razaoSocial
        }
        
        // Coloca caixa alta / caixa baixa
        this.nomeFantasiaUpper = function () {
            return this.nomeFantasia.toUpperCase()
        }

        this.nomeFantasiaLower = function () {
            return this.nomeFantasia.toLowerCase()
        }

        this.razaoSocialUpper = function () {
            return this.razaoSocial.toUpperCase()
        }

        this.razaoSocialLower = function () {
            return this.razaoSocial.toLowerCase()
        }

        Object.defineProperty(this, "descricao", {
        get: function () {
        return `
        Razão Social: ${this.razaoSocial}
        Nome Fantasia: ${this.nomeFantasia}
        ${[...this.clientes].map(c => c.detalhes).join("\n")}
        `;
            },
        })
    }
}

let telefoneTeste1 = new Telefone ('12', '99999999')
let telefoneTeste2 = new Telefone ('21', '99667788')

// Cliente n1
let endereco1 = new Endereco ('SP', 'São José dos Campos', 'Rua 1', 123)
let Cliente1 = new Cliente('Gerson', '12345678900', endereco1)
Cliente1.telefones.add(telefoneTeste1)
Cliente1.telefones.add(telefoneTeste2)

// Cliente n2
let endereco2 = new Endereco ('SP', 'Jacareí', 'Rua 3', 333)
let Cliente2 = new Cliente('Leo', '00987654321', endereco2)
Cliente2.telefones.add(telefoneTeste1)
Cliente2.telefones.add(telefoneTeste2)

let empresa1 = new Empresa('ABC LTDA', 'Mercado Online', '11222333444455', endereco1)
empresa1.clientes.add(Cliente1)
empresa1.clientes.add(Cliente2)

console.log(empresa1.descricao)