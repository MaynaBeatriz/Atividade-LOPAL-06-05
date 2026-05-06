let numUm

numUm = Number(prompt("Digite o número para aparecer a tabuada"));
let mensagem = "";
for (let i = 1; i <= 10; i= i+1) {
mensagem = `${mensagem}${i} x ${numUm} = ${numUm*i}
`

    alert(mensagem);

}