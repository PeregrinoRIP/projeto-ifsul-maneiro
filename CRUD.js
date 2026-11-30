
let cartas = recuperarRegistros("cartas")

async function carregarDados() {
    if (!cartas) {
        const resposta = await fetch("../data/dados.json")
        const dados = await resposta.json()

        cartas = dados.cartas
        persistir("cartas", cartas)
    }

    document.getElementById("tabela").innerHTML = listar()
}

carregarDados()

function listar() {
    let retorno = "";

    cartas.forEach(c => {
        retorno += `<tr>
            <td>${c.nome}</td>
            <td>${c.ataque}</td>
            <td>${c.defesa}</td>
            <td>${c.raridade}</td>
            <td>${c.categoriaId}</td>
            <td>${c.colecaoId}</td>
            <td>
                <button class="btn btn-sm btn-danger"
                onclick='excluir(${c.id})'>Deletar</button>

                <button class="btn btn-sm btn-warning"
                onclick='buscarProForm(${c.id})'>Alterar</button>
            </td>
        </tr>`
    })

    return retorno
}

function adicionar(nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId) {
    let novoid = cartas.length > 0
        ? Math.max(...cartas.map(c => c.id)) + 1
        : 1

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
    }

    cartas.push(novo)
    persistir("cartas", cartas)

    let resultado = listar()
    const tabela = document.getElementById("tabela")
    tabela.innerHTML = resultado
}

function buscar(id) {
    const carta = cartas.find(c => c.id === id)

    if (carta) {
        return carta
    }
    else {
        return null
    }
}

function excluir(id) {
    const indice = cartas.findIndex(c => c.id === id)

    if (indice !== -1) {
        cartas.splice(indice, 1)
        persistir("cartas", cartas)

        let resultado = listar()
        const tabela = document.getElementById("tabela")
        tabela.innerHTML = resultado

        return true
    }
    else {
        return false
    }
}

function persistir(chave, valorJson) {
    localStorage.setItem(chave, JSON.stringify(valorJson));
}

function recuperarRegistros(chave) {
    const regs = localStorage.getItem(chave)

    if (regs) {
        return JSON.parse(regs)
    }
    else {
        return null
    }
}

function gravarDoForm() {
    const id = document.getElementById("id").value
    const nome = document.getElementById("nome").value
    const descricao = document.getElementById("descricao").value
    const ataque = Number(document.getElementById("ataque").value)
    const defesa = Number(document.getElementById("defesa").value)
    const raridade = document.getElementById("raridade").value
    const imagem = document.getElementById("imagem").value
    const categoriaId = Number(document.getElementById("categoriaId").value)
    const colecaoId = Number(document.getElementById("colecaoId").value)

    if (id) {
        alterar(Number(id), nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId)
    }
    else {
        adicionar(nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId)
    }

    document.getElementById("formulario").reset()
    document.getElementById("id").value = ""
}

function buscarProForm(id) {
    const c = buscar(id)

    if (c) {
        document.getElementById("id").value = c.id
        document.getElementById("nome").value = c.nome
        document.getElementById("descricao").value = c.descricao
        document.getElementById("ataque").value = c.ataque
        document.getElementById("defesa").value = c.defesa
        document.getElementById("raridade").value = c.raridade
        document.getElementById("imagem").value = c.imagem
        document.getElementById("categoriaId").value = c.categoriaId
        document.getElementById("colecaoId").value = c.colecaoId
    }
}

function alterar(id, nome, descricao, ataque, defesa, raridade, imagem, categoriaId, colecaoId) {
    const indice = cartas.findIndex(c => c.id === id)

    if (indice !== -1) {
        cartas[indice] = {
            id: id,
            nome: nome,
            descricao: descricao,
            ataque: ataque,
            defesa: defesa,
            raridade: raridade,
            imagem: imagem,
            categoriaId: categoriaId,
            colecaoId: colecaoId
        }

        persistir("cartas", cartas)

        let resultado = listar()
        const tabela = document.getElementById("tabela")
        tabela.innerHTML = resultado
    }
}
