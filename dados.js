let lebron = {
    nome: "lebron",
    profissao: "jogador de basquete, dublador, roteirista, produtor de televisao",
    frasepessoal: "nada é entregue a você, voce tem que ganhar tudo na vida",
    idade: 41, 
    cidade: "akron",
    contato: "rede social ou cartas para agencia"
}

const nome = document.querySelector(".nome")
nome.textContent = lebron.nome

const profissao = document.querySelector(".profissao")
profissao.textContent = lebron.profissao

const frasepessoal = document.querySelector(".frasepessoal")
frasepessoal.textContent = lebron.frasepessoal

const idade = document.querySelector(".idade")
idade.textContent = lebron.idade

const cidade = document.querySelector(".cidade")
cidade.textContent = lebron.cidade

const contato = document.querySelector(".contato")
contato.textContent = lebron.contato
