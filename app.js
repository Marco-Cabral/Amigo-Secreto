let nomeAmigo = [];   // variante/array/lista

function adicionarAmigo() {        // Adiciona um novo amigo à lista            
    let nome = document.querySelector('#amigo').value;  //pega o elemento input e texto digitado
    if (nome === '') {            // Valida se está vazio
        alert('Insira um nome');
        return; //interrompe a função 
    }
    nomeAmigo.push(nome);                          //guardar texto digitado/array []
    listaAmigos();                                 // Atualiza a lista visível chamando a função de exibição
    document.querySelector('#amigo').value = '';   // Limpa campo
}

function listaAmigos() {                                // Exibe no HTML todos os nomes guardados no array nomeAmigo
    const lista = document.querySelector('#listaAmigos');  // Seleciona o elemento <ul> (ou <ol>) que mostrará os amigos
    lista.innerHTML = '';                         // Limpa campo após um nome add

    for (let i = 0; i < nomeAmigo.length; i++) {    // Percorre o array e cria um <li> para cada amigo
        const item = document.createElement('li');  // cria um novo <li>
        item.textContent = nomeAmigo[i];            // define o texto com o nome
        lista.appendChild(item);                    // insere o <li> dentro da <ul>
    }
}

function sortearAmigo() {             // Sorteia um amigo aleatório da lista
    if (nomeAmigo.length === 0) {      // Verifica se há nomes
        alert('Não há nenhum amigo na lista!');
        return;
    }
  
    const indice = Math.floor(Math.random() * nomeAmigo.length);   // Escolhe um índice aleatório
    const nomeSorteado = nomeAmigo[indice];

    document.querySelector('#resultado').innerHTML =     // Mostra o resultado no elemento com id="resultado"
        `O nome do seu amigo secreto é ${nomeSorteado}!`;

    nomeAmigo.splice(indice, 1);         // Remove o nome sorteado para não repetir
    listaAmigos();                       // Atualiza a lista exibida
}
function reiniciarJogo() {      // Reinicia o jogo, limpando tudo

    nomeAmigo = [];            // Zera o array
    document.querySelector('#listaAmigos').innerHTML = '';      // limpa lista resuatado e amigos 
    document.querySelector('#resultado').innerHTML = '';        //       ||           ||
    document.querySelector('#amigo').value = '';                //       ||           ||
} teste