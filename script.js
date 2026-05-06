let quantidade = -1
let soma = 0
let media
let numUm

while (numUm != 0){
    numUm = Number(prompt("Digite um número (digite 0 para sair)"));
soma = soma + numUm;
quantidade++
media = soma / quantidade
}
alert (`Você inseriu ${quantidade} a soma desses números é ${soma} e a média desses números seria ${media}`);







