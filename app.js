let nomeAmigo = [];    //variante


function adicionarAmigo() {                                 
    let nome = document.querySelector('#amigo').value; //pega o elemento input e texto digitado 
    
    if(nome == '') {//valilda se está vazio
        alert('Insira um nome');   // exibe o alerta na página
        return;//interrompe a função 
    }

    nomeAmigo.push(nome);                                  //guardar texto digitado/array []
    console.log(nomeAmigo);                                //mostrar no console
    document.querySelector('#amigo').value = '';           //limpar campo
}
 