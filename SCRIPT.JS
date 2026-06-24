const prompt = require('prompt-sync')();

let pessoa = {
    nome: "",
    idade: "",
    hobbie: "",
};

pessoa.nome = prompt("Digite o seu nome:");
pessoa.idade = parseInt(prompt("Digite a sua idade:"));
pessoa.hobbie = prompt("Digite o seu hobbie:");


console.log("Seu nome: ",pessoa.nome ,"Sua idade: " , pessoa.idade,"Seu hobbie; ",pessoa.hobbie,)
