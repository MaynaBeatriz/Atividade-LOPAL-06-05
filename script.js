let opcao;
do{

opcao = Number((prompt)`Escolha as opções a seguir: | 1-Inserir Produto | 2- Listar os Produtos | 3-Sair`);

if (opcao === 1){
   prompt("você escolheu para inserir os produtos, Quais são eles?"); 
}if (opcao === 2){
    prompt("você escolheu Listar os Produtos:");
}


}while (opcao != 3);
alert("Sua sessão foi Encerrada");







