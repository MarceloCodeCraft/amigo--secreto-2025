let amigos = []; // Lista de amigos

// Função para adicionar um nome à lista de amigos
function adicionarAmigo() {
    const amigoInput = document.getElementById('amigo'); // Captura o input de nome
    const nome = amigoInput.value.trim(); // Limpa espaços extras

    if (nome && !amigos.includes(nome)) {
        amigos.push(nome); // Adiciona o nome à lista de amigos
        amigoInput.value = ''; // Limpa o campo de entrada
        atualizarListaAmigos(); // Atualiza a lista exibida
    } else {
        alert('Nome inválido ou já adicionado.'); // Alerta se o nome já foi adicionado ou se for inválido
    }
}

// Função para atualizar a lista de amigos na tela
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos'); // Captura a lista de amigos
    lista.innerHTML = ''; // Limpa a lista antes de adicionar os novos itens

    amigos.forEach(nome => {
        const li = document.createElement('li'); // Cria um item de lista
        li.textContent = nome; // Define o nome dentro do item
        lista.appendChild(li); // Adiciona o item à lista
    });
}

// Função para sortear um amigo secreto
function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Precisa de pelo menos 2 participantes para realizar o sorteio.'); // Verifica se há amigos suficientes
        return;
    }

    let sorteado = amigos[Math.floor(Math.random() * amigos.length)]; // Sorteia aleatoriamente um amigo
    exibirResultado(sorteado); // Exibe o resultado do sorteio

    // Desabilita o botão de sorteio após o sorteio
    document.querySelector('.button-draw').disabled = true;
    document.querySelector('.button-draw').style.display = 'none'; // Oculta o botão
}

// Função para exibir o resultado do sorteio
function exibirResultado(sorteado) {
    const resultadoDiv = document.getElementById('resultado'); // Captura a div onde o resultado será exibido
    resultadoDiv.innerHTML = ''; // Limpa o resultado anterior

    const p = document.createElement('p'); // Cria um parágrafo
    p.textContent = `${sorteado} foi sorteado!`; // Exibe o nome do sorteado
    resultadoDiv.appendChild(p); // Adiciona o parágrafo à div de resultado
}

