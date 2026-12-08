// Vamos trabalhar com arrays para simular um bando de dados
// Essa array vai armazenar nossos jogos

const nomes = [
"God of War: Ragnarok",
"Cyberpunk 2077",
"God of War",
"Spider-man 2",
"The Last of Us",
"Red Dead Redemption 2",
"Resident Evil 2 Remake",
"GTA VI",
"Assetto Corsa",
]

const precos = [229.99, 189.99, 109.99, 149.99, 159.99, 99.99, 139.99, 549.99, 79.99,]
 
// Inicialmente, nenhum jogo foi adicionado no carrinho

let quantidade = [0, 0, 0, 0, 0, 0, 0, 0, 0,]

// Exemplo: 
// nomes[0] -> God of War: Ragnarok
// precos[0] -> 199,99
// quantidade[0] -> 0

// ======================
// 1. Adicionar jogo 
// ======================

// Lembrando que uma função é um bloco de código que realiza uma tarefa. O parâmetro "indice" recebe a posição do jogo escolhido

function adicionarJogo(indice){
    // Pega a quantidade atual e soma 1
    // Exemplo se a quantidade era 2, passa a ser 3
    quantidade[indice] = quantidade[indice] + 1
    // chama outra função para atualizar o HTML
    atualizarTela()
}

// ====================
// 2. Remover jogo
// ====================

function removerJogo(indice){
    // O if verifica se a quantidade é maior que zero
    // Isso impede que a quantidade fique negativa
    if(quantidade[indice] > 0){
        // subtrai uma unidade da quantidade atual
        quantidade[indice] = quantidade[indice] - 1
    }
    atualizarTela()
}

// =====================
// 3. Calcular subtotal
// =====================

// Esta função não recebe parâmetros, pois utiliza os arrays que ja foram declarados

function calcularSubtotal(){
    // Váriavel que acumula os valores da compra 
    let subtotal = 0
    // FOR: estrutura que repete instruções
    // let i = 0, -> começa na posição 0
    // preços.length -> quantidade de elementos da array
    // i++ -> aumenta i em uma unidade
    for(i = 0; i < precos.length;i++){
        // Multiplicação do preço pela quantidade e acumula
        // Exemplo: 199,99 * 2 
        subtotal = subtotal + precos[i] * quantidade[i]
    }
    // RETURN: devolve o resultado para quem chamou a função 
    return subtotal
}

// ======================
// 4. Calcular desconto
// ======================

// Recebe o subtotal como parâmetro
// Ex: calcularDesconto(200)

function calcularDesconto(subtotal){
    let percentual = 0
    // DOM: permite que javascript acesse o HTML 
    // Document: representa o documento o HTML
    // getElementById: procura um elemento pelo id
    // value: captura o valor de um campo
    let pagamento = document.getElementById('pagamento').value()
    // trim() -> Remove os espaços do in
    // toUpperCase() -> Transforma o texto em maíuscula
    let cupom = document.getElementById('cupom').value.trim().toUpperCase()
    // === compara se os valores são iguais
    // Se o pagamento for pix, adiciona 10% de desconto
    if(pagamento === "pix"){
        percentual = percentual + 0.05
    }
    // Se o cupom estiver correto, adiciona mais 10%
    if(cupom === "pix"){
        percentual = percentual + 0.10
    }
    // Os descontos são cumulativos: 5% + 10% = 15%
    // Exemplo: 200 * 0.15 = 30 reais de desconto
    return subtotal * percentual
}

// ===================
// 5. CALCULAR TOTAL
// ===================

function calcularTotal(){
    let subtotal = calcularSubtotal()
    // Subtrai o desconto do subtotal
    // Exemplo: 200 - 30 = 170
    return subtotal - calcularDesconto(subtotal)
}

// ===================
// 6. FORMATAR MOEDA
// ===================

// Recebe um número e devolve um texto em reais

function formatarMoeda(valor){
     // toLocaleString() é um método do JS
    // pt-BR Padrão brasileiro
    // Currency Formatação monetarios
    // BRL Real Brasileiros
    return valor.toLocaleString("pt-BR",{
        style: "currency",
        currency: "BRL"
    })
}

// =======================
// 7. ATUALIZAR TELA
// =======================

// Esta função conecta os dados JS ao HTML. Sempre que o carrinho mudar, ela deverá ser executada.

function atualizarTela(){
    // Localiza o elemento HTML com o id = "lista"
    // textContent permite alterar o texto de um elemento
    // As aspas vazias limpam o conteúdo anterior
    lista.textContent
    document.getElementById("mensagem").textContent =  ""
    // Percorre todos os jogos do catálogo
    for(let i = 0; i < nomes.length; i++){
        // O operador + também permite juntar textos 
        // "qtd" + 0 -> "qtd0"
        // "qtd" + 1 -> "qtd1"
        // Assim, localizamos o elemento de cada jogo
        document.getElementById("qtd" + i)
        .textContent = quantidade[i]
        // Mostra no carrinho somento os jogos selecionados
        if(quantidade[i] > 0){
            // createElement() cria um elemento no HTML
            // li representa um item de lista
            let item = document.createElement("lista")
            // Monta o texto com quantidade, nome e preço
            // Exemplo: 2 x Spider-Man 2 - R$ 499,90
            item.textContent = quantidade[i] + ' X ' +
            nomes[i] + ' - ' + formatarMoeda(precos[i] * quantidade[i])
            // appendChild() adiciona o item da lista
            lista.appendChild(item)
        }
    }
    // Calcula o subtotal utilizando a função já criada 
    let subtotal = calcularSubtotal()
    // Verifica se o carrinho está vazio
    if(subtotal === 0){
        lista.textContent = "Seu carrinho está vazio."
    }
    // Captura o cupom digitado
    let cupom = document.getElementById("cupom")
    .value.trim().toUpperCase()
    // Localiza o elemento que apresentará o aviso
    let aviso = document.getElementById("avisoCupom")
    // Verificando o cupons
    if(cupom === "NIG10"){
        aviso.textContent = "Cupom válido!"
    } else if(cupom !== ""){
        // !== significa diferente de valor ou tipo
        aviso.textContent = "Cupom inválido"
    } else {
        aviso.textContent = ""
    }
}