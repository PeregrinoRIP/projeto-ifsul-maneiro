
const CHAVE = "cardvault_cartas_v2";
let cartas = [];

async function carregarDados() {
    try {
        const registros = recuperarRegistros(CHAVE);

        if (registros !== null) {
            cartas = registros;
        } else {
            const resposta = await fetch("./cartas.json");

            if (!resposta.ok) {
                throw new Error("Erro ao carregar cartas.json: " + resposta.status);
            }

            const dados = await resposta.json();
            cartas = dados.cartas || [];
            persistir(CHAVE, cartas);
        }

        atualizarTabela();
    } catch (erro) {
        console.error(erro);
        alert("Erro ao carregar os dados. Verifique o JSON e o servidor.");
        cartas = [];
        atualizarTabela();
    }
}

function listar() {
    let retorno = "";

    cartas.forEach(c => {
        retorno += `<tr>
            <td>${c.id}</td>
            <td>${c.nome}</td>
            <td>${c.ataque}</td>
            <td>${c.defesa}</td>
            <td>${c.raridade}</td>
            <td>${c.categoriaId}</td>
            <td>${c.colecaoId}</td>
            <td><img src="${c.imagem}" width="80"></td>
            <td>
                <button type="button" onclick="buscarProForm(${c.id})">Alterar</button>
                <button type="button" onclick="excluir(${c.id})">Deletar</button>
            </td>
        </tr>`;
    });

    return retorno;
}

function adicionar(nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId) {
    const novoid = cartas.length > 0
        ? Math.max(...cartas.map(c => Number(c.id))) + 1
        : 1;

    const novo = {
        id: novoid,
        nome: nome,
        descricao: descricao,
        ataque: ataque,
        defesa: defesa,
        raridade: raridade,
        imagem: imagem,
        categoriaId: categoriaId,
        colecaoId: colecaoId
    };

    cartas.push(novo);
    persistir(CHAVE, cartas);
    atualizarTabela();
}

function buscar(id) {
    return cartas.find(c => Number(c.id) === Number(id)) || null;
}

function excluir(id) {
    if (id === undefined || id === null || id === "") {
        id = document.getElementById("id").value;
    }

    if (!id) {
        alert("Informe o ID da carta.");
        return;
    }

    const indice = cartas.findIndex(c => Number(c.id) === Number(id));

    if (indice !== -1) {
        cartas.splice(indice, 1);
        persistir(CHAVE, cartas);
        atualizarTabela();
        limparForm();
    } else {
        alert("Carta não encontrada.");
    }
}

function persistir(chave, valorJson) {
    localStorage.setItem(chave, JSON.stringify(valorJson));
}

function recuperarRegistros(chave) {
    const regs = localStorage.getItem(chave);

    if (regs !== null) {
        return JSON.parse(regs);
    }

    return null;
}

function gravarDoForm() {
    const id = document.getElementById("id").value;
    const nome = document.getElementById("nome").value;
    const descricao = document.getElementById("descricao").value;
    const ataque = Number(document.getElementById("ataque").value || 0);
    const defesa = Number(document.getElementById("defesa").value || 0);
    const raridade = document.getElementById("raridade").value;
    const imagem = document.getElementById("imagem").value;
    const categoriaId = Number(document.getElementById("categoriaId").value || 0);
    const colecaoId = Number(document.getElementById("colecaoId").value || 0);

    if (!nome.trim()) {
        alert("Informe o nome da carta.");
        return;
    }

    if (id !== "") {
        alterar(Number(id), nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId);
    } else {
        adicionar(nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId);
    }

    limparForm();
}

function buscarProForm(id) {
    if (id === undefined || id === null || id === "") {
        id = document.getElementById("id").value;
    }

    if (!id) {
        alert("Informe o ID da carta.");
        return;
    }

    const c = buscar(id);

    if (c) {
        document.getElementById("id").value = c.id;
        document.getElementById("nome").value = c.nome;
        document.getElementById("descricao").value = c.descricao;
        document.getElementById("ataque").value = c.ataque;
        document.getElementById("defesa").value = c.defesa;
        document.getElementById("raridade").value = c.raridade;
        document.getElementById("imagem").value = c.imagem;
        document.getElementById("categoriaId").value = c.categoriaId;
        document.getElementById("colecaoId").value = c.colecaoId;
    } else {
        alert("Carta não encontrada.");
    }
}

function alterar(id, nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId) {
    const indice = cartas.findIndex(c => Number(c.id) === Number(id));

    if (indice !== -1) {
        cartas[indice] = {
            id: Number(id),
            nome: nome,
            descricao: descricao,
            ataque: ataque,
            defesa: defesa,
            raridade: raridade,
            imagem: imagem,
            categoriaId: categoriaId,
            colecaoId: colecaoId
        };

        persistir(CHAVE, cartas);
        atualizarTabela();
    } else {
        alert("Carta não encontrada para alteração.");
    }
}

function atualizarTabela() {
    document.getElementById("tabela").innerHTML = listar();
}

function limparForm() {
    document.getElementById("formulario").reset();
    document.getElementById("id").value = "";
}

carregarDados();
