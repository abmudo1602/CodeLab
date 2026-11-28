// ELEMENTOS DO HTML
let cadastro = document.getElementById('cadastro');
let paginaQuestao = document.getElementById('questao');
let nome = document.getElementById('inputNome');
let butao = document.getElementById('butaoComecar');
let erro = document.getElementById('avisoErro');

// VARIAVEIS QUE VOU UTILIZAR
let perguntaAtual = 0;
let respostasSalvas = {};

// Placar
let placar = [];

// LISTA DE QUESTOES
let questoes = [
    {
        id: 1,
        enuciado: "Quanto é 66 + 1 ?",
        opcoes: ["70", "69", "68", "67"],
        respostaCerta: "67",
        pontos: 2
    },
    {
        id: 2,
        enuciado: "Qual dinossauro tem asa?",
        opcoes: ["T-Rex", "Triceratops", "Braquiossauro", "Microraptor"],
        respostaCerta: "Microraptor",
        pontos: 2
    },
    {
        id: 3,
        enuciado: "Quanto é 1 + 1 ?",
        opcoes: ["2", "6", "7", "11"],
        respostaCerta: "2",
        pontos: 2
    }
];

function salvarProgresso() {
    localStorage.setItem('quiz_nome', nome.value);
    localStorage.setItem('quiz_perguntaAtual', perguntaAtual);
    localStorage.setItem('quiz_respostas', JSON.stringify(respostasSalvas));
}

function carregarProgresso() {
    let nomeSalvo = localStorage.getItem('quiz_nome');
    let perguntaSalva = localStorage.getItem('quiz_perguntaAtual');
    let respostasGuardadas = localStorage.getItem('quiz_respostas');

    // Se existir um nome salvo, vai restaurar o estado do jogo
    if (nomeSalvo) {
        nome.value = nomeSalvo;
        perguntaAtual = perguntaSalva ? Number(perguntaSalva) : 0;
        respostasSalvas = respostasGuardadas ? JSON.parse(respostasGuardadas) : {};

        proximo();
        criarQuestao(questoes[perguntaAtual]);
    }
}

// FUNCAO PARA VALIDAR O NOME
function validarNome() {
    let valorNome = nome.value;

    // Verifica se o nome tem mais de 10 caracteres ou está vazio
    if (valorNome.length > 10 || !valorNome.trim()) {
        erro.innerText = 'Digite um nome válido';
        erro.style.color = 'red';
        return;
    } else {
        // Salva o nome assim que começa e vai para as questoes
        salvarProgresso();
        proximo();
        criarQuestao(questoes[0]);
    }
}

// FUNCAO PARA SAIR DO CADASTRO E IR PARA AS QUESTOES
function proximo() {
    cadastro.style.display = 'none';
    paginaQuestao.style.display = 'block';
}

// FUNCAO PARA CRIAR E MOSTRAR AS QUESTOES NA TELA
function criarQuestao(questaoAtual) {
    let numeroQuestao = document.getElementById('numeroQuestao');
    let textoQuestao = document.getElementById('textoQuestao');
    let itens = document.getElementById('itens');
    let botaoAvancar = document.getElementById('avancar');
    let botaoEnviar = document.getElementById('enviarRespostas');
    let botaoVoltar = document.getElementById('butaoVoltar');

    // Coloca o numero e o enunciado da questao
    numeroQuestao.innerHTML = `Questão ${questaoAtual.id}`;
    textoQuestao.innerHTML = questaoAtual.enuciado;

    // Limpa as opcoes anteriores antes de mostrar as novas
    itens.innerHTML = '';

    // Percorre todas as opcoes da questao
    questaoAtual.opcoes.forEach((value) => {
        const opcao = document.createElement('p');
        opcao.textContent = value;

        // Verifica se essa opcao ja foi selecionada anteriormente
        if (respostasSalvas[questaoAtual.id] === value) {
            // Se tiver, ele mantém com a class selecionada, que vai manter com a cor verde
            opcao.classList.add('selecionada');
        }

        // Quando clicar em uma opcao, salva a resposta escolhida
        opcao.onclick = function() {
            responder(questaoAtual.id, value, opcao);
        };

        itens.appendChild(opcao);
    });

    // Desabilita o botão Avançar se estiver na última questão
    if (perguntaAtual === questoes.length - 1) {
        botaoAvancar.disabled = true;
    } else {
        botaoAvancar.disabled = false;
    }

    // Habilita o botão Enviar Respostas APENAS na última questão
    if (perguntaAtual === questoes.length - 1) {
        botaoEnviar.disabled = false;
    } else {
        botaoEnviar.disabled = true;
    }

    // Desabilita o botão Voltar se estiver na primeira questão
    if (perguntaAtual === 0) {
        botaoVoltar.disabled = true;
    } else {
        botaoVoltar.disabled = false;
    }
}

// FUNCAO PARA SALVAR A RESPOSTA ESCOLHIDA
function responder(idQuestao, respostaEscolhida, elementoClicado) {
    // Salva a resposta usando o ID da questao
    respostasSalvas[idQuestao] = respostaEscolhida;

    // Remove a selecao das outras opcoes
    const todasOpcoes = document.querySelectorAll('#itens p');
    todasOpcoes.forEach(item => item.classList.remove('selecionada'));

    // Marca a opcao que foi clicada
    elementoClicado.classList.add('selecionada');

    // Salva no localStorage
    salvarProgresso();
    console.log("Respostas salvas:", respostasSalvas);
}

// FUNCAO PARA VOLTAR UMA QUESTAO
function voltarQuestao() {
    // Verifica se nao tá na primeira questao
    if (perguntaAtual > 0) {
        perguntaAtual--;
        salvarProgresso();

        // Mostra a questao anterior
        criarQuestao(questoes[perguntaAtual]);
    }
}

// FUNCAO PRA AVANCAR UMA QUESTAO
function proximaQuestao() {
    // Verifica se ainda existem questoes pela frente
    if (perguntaAtual < questoes.length - 1) {
        perguntaAtual++;
        salvarProgresso();

        // Mostra a proxima questao
        criarQuestao(questoes[perguntaAtual]);
    }
}

// FUNCAO PARA CORRIGIR AS RESPOSTAS E MOSTRAR A PONTUACAO
function enviarResposta() {
    let acertos = questoes.filter((item) => {
        return respostasSalvas[item.id] == item.respostaCerta;
    });

    let pontos = acertos.reduce((total, item) => total + item.pontos, 0);

    // 1. Vai pegar o placar antigo (ou cria uma lista vazia se não existir)
    let placar = JSON.parse(localStorage.getItem('quiz_placar')) || [];

    // 2. Adiciona o jogador atual e sua pontuação na lista
    placar.push({
        nome: nome.value,
        pontos: pontos
    });

    // 3. Vai salvar o placar atualizado de volta no localStorage
    localStorage.setItem('quiz_placar', JSON.stringify(placar));

    alert(`${nome.value}, você acertou ${acertos.length} questões e fez ${pontos} pontos!`);

    // 4. Limpa APENAS o progresso da partida atual (mantendo o "quiz_placar" intacto)
    localStorage.removeItem('quiz_nome');
    localStorage.removeItem('quiz_perguntaAtual');
    localStorage.removeItem('quiz_respostas');
}

carregarProgresso();
