// ======================================================
// BURGER BUY — LÓGICA
// Os dados (produtos, promoções, cupons, loja) ficam em dados.js.
// ======================================================

const CHAVE_SALVA = "burgerbuy:v1";

// ---------- Estado ----------
const estado = {
    categoria: produtos[0].categoria,
    modo: "Retirada",
    cupom: null,
    carrinho: {} // { idDoProduto: quantidade }
};

const porId = new Map(produtos.map(p => [p.id, p]));
const $ = id => document.getElementById(id);

const ICONE_MAIS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICONE_MENOS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

// ======================================================
// UTILIDADES
// ======================================================
function formatar(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function arredondar(valor) {
    return Math.round(valor * 100) / 100;
}

function anunciar(texto) {
    $("anuncio").textContent = texto;
}

// Avisa no console se algum id das configurações estiver errado
function validarConfiguracao() {
    const conferir = (id, onde) => {
        if (!porId.has(id)) console.warn(`Id "${id}" em ${onde} não existe em produtos.`);
    };
    Object.keys(PROMOCOES).forEach(id => conferir(id, "PROMOCOES"));
    Object.entries(ETIQUETAS).forEach(([nome, lista]) => lista.forEach(id => conferir(id, `ETIQUETAS.${nome}`)));
}

// ======================================================
// SALVAR E CARREGAR (localStorage)
// ======================================================
function salvar() {
    try {
        localStorage.setItem(CHAVE_SALVA, JSON.stringify({
            carrinho: estado.carrinho, modo: estado.modo, cupom: estado.cupom
        }));
    } catch { /* navegador sem armazenamento: o site funciona, só não lembra */ }
}

function carregar() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_SALVA));
        if (!salvo) return;
        for (const [id, qtd] of Object.entries(salvo.carrinho || {})) {
            if (porId.has(id) && Number.isInteger(qtd) && qtd > 0) estado.carrinho[id] = qtd;
        }
        if (salvo.modo === "Retirada" || salvo.modo === "Delivery") estado.modo = salvo.modo;
        if (salvo.cupom && CUPONS[salvo.cupom]) estado.cupom = salvo.cupom;
    } catch { /* dados antigos ou inválidos: começa do zero */ }
}

// ======================================================
// PREÇOS E ETIQUETAS
// ======================================================
function emPromocao(produto) {
    return produto.id in PROMOCOES;
}

function precoAtual(produto) {
    return emPromocao(produto) ? PROMOCOES[produto.id] : produto.preco;
}

function etiquetasDe(produto) {
    const lista = [];
    if (emPromocao(produto)) lista.push("promocao");
    for (const nome in ETIQUETAS) {
        if (ETIQUETAS[nome].includes(produto.id)) lista.push(nome);
    }
    return lista;
}

// ======================================================
// CARDÁPIO
// ======================================================
// naAreaDePromocoes: dentro da área de promoções a etiqueta "Promoção" seria repetição
function criarItem(p, naAreaDePromocoes = false) {
    const etiquetas = etiquetasDe(p)
        .filter(nome => !(naAreaDePromocoes && nome === "promocao"))
        .map(nome => `<span class="etiqueta ${nome}">${ROTULOS[nome]}</span>`)
        .join("");

    const precos = emPromocao(p)
        ? `<span class="preco-antigo"><span class="so-leitor">De </span>${formatar(p.preco)}</span>
           <span class="preco"><span class="so-leitor">Por </span>${formatar(precoAtual(p))}</span>`
        : `<span class="preco">${formatar(p.preco)}</span>`;

    const descricao = p.descricao ? `<p class="item-desc">${p.descricao}</p>` : "";

    return `
        <li class="item">
            <div class="item-icone">${icone(p.id)}</div>
            <div class="item-info">
                <h3 class="item-nome">${p.nome}</h3>
                ${descricao}
                <div class="item-meta">${etiquetas}</div>
                <div class="item-precos">${precos}<span class="no-pedido" data-no-pedido="${p.id}" hidden></span></div>
            </div>
            <button type="button" class="btn-add" data-add="${p.id}" aria-label="Adicionar ${p.nome}">${ICONE_MAIS}<span class="txt">Adicionar</span></button>
        </li>`;
}

function renderizarCategorias() {
    const nomes = [...new Set(produtos.map(p => p.categoria))];
    $("categorias").innerHTML = nomes
        .map(n => `<button type="button" class="chip" data-categoria="${n}" aria-pressed="${n === estado.categoria}">${n}</button>`)
        .join("");
}

function renderizarProdutos() {
    $("lista-produtos").innerHTML = produtos
        .filter(p => p.categoria === estado.categoria)
        .map(p => criarItem(p))
        .join("");
}

function renderizarPromocoes() {
    const lista = produtos.filter(emPromocao);
    $("promocoes").hidden = lista.length === 0; // sem promoção, a área some
    $("lista-promocoes").innerHTML = lista.map(p => criarItem(p, true)).join("");
}

// ======================================================
// CARRINHO
// ======================================================
function calcular() {
    let subtotal = 0;
    let itens = 0;
    for (const [id, qtd] of Object.entries(estado.carrinho)) {
        subtotal += precoAtual(porId.get(id)) * qtd;
        itens += qtd;
    }
    subtotal = arredondar(subtotal);

    const entrega = estado.modo === "Delivery" && subtotal > 0 ? TAXA_ENTREGA : 0;
    const descontoEntrega = ENTREGA_GRATIS ? entrega : 0;
    const descontoCupom = estado.cupom ? arredondar(subtotal * CUPONS[estado.cupom]) : 0;
    const total = arredondar(subtotal + entrega - descontoEntrega - descontoCupom);

    return { subtotal, itens, entrega, descontoEntrega, descontoCupom, total };
}

function renderizarCarrinho() {
    const ids = Object.keys(estado.carrinho);

    if (ids.length === 0) {
        $("itens-carrinho").innerHTML =
            `<li class="vazio">Seu carrinho está vazio. Escolha algo no cardápio.</li>`;
    } else {
        $("itens-carrinho").innerHTML = ids.map(id => {
            const p = porId.get(id);
            const qtd = estado.carrinho[id];
            return `
                <li>
                    <div class="item-cart">
                        <span class="item-cart-nome">${p.nome}</span>
                        <span class="item-cart-total">${formatar(precoAtual(p) * qtd)}</span>
                        <div class="passo">
                            <button type="button" data-menos="${id}" aria-label="${qtd === 1 ? "Remover" : "Diminuir quantidade de"} ${p.nome}">${ICONE_MENOS}</button>
                            <output aria-label="Quantidade de ${p.nome}">${qtd}</output>
                            <button type="button" data-mais="${id}" aria-label="Aumentar quantidade de ${p.nome}">${ICONE_MAIS}</button>
                        </div>
                        <span class="item-cart-un">${formatar(precoAtual(p))} cada</span>
                    </div>
                </li>`;
        }).join("");
    }

    // "2 no pedido" ao lado do preço, em cada lista
    document.querySelectorAll("[data-no-pedido]").forEach(el => {
        const qtd = estado.carrinho[el.dataset.noPedido] || 0;
        el.hidden = qtd === 0;
        el.textContent = qtd ? `· ${qtd} no pedido` : "";
    });

    // Retirada / Delivery
    document.querySelectorAll("[data-modo]").forEach(b =>
        b.setAttribute("aria-pressed", String(b.dataset.modo === estado.modo)));

    atualizarTotais();
}

function atualizarTotais() {
    const c = calcular();

    $("subtotal").textContent = formatar(c.subtotal);
    $("entrega").textContent = formatar(c.entrega);
    $("entrega-gratis").textContent = "− " + formatar(c.descontoEntrega);
    $("desconto").textContent = "− " + formatar(c.descontoCupom);
    $("total").textContent = formatar(c.total);
    $("rotulo-cupom").textContent = estado.cupom ? `Cupom ${estado.cupom}` : "Cupom";

    // só mostra as linhas que têm valor
    $("linha-entrega").hidden = c.entrega === 0;
    $("linha-entrega-gratis").hidden = c.descontoEntrega === 0;
    $("linha-cupom").hidden = c.descontoCupom === 0;

    // botões só funcionam com itens no carrinho
    $("finalizar").disabled = c.itens === 0;
    $("limpar").disabled = c.itens === 0;

    // resumo da barra flutuante (celular)
    $("barra-resumo").textContent =
        `Carrinho · ${c.itens} ${c.itens === 1 ? "item" : "itens"} · ${formatar(c.total)}`;
}

function adicionar(id) {
    estado.carrinho[id] = (estado.carrinho[id] || 0) + 1;
    mudou();
    anunciar(`${porId.get(id).nome} adicionado. ${descreverPedido()}`);
}

function alterar(id, delta) {
    const nova = (estado.carrinho[id] || 0) + delta;
    if (nova <= 0) delete estado.carrinho[id];
    else estado.carrinho[id] = nova;
    mudou();

    const nome = porId.get(id).nome;
    anunciar(nova <= 0 ? `${nome} removido. ${descreverPedido()}` : `${nome}: ${nova}. ${descreverPedido()}`);
}

function limpar() {
    estado.carrinho = {};
    estado.cupom = null;
    $("cupom").value = "";
    mostrarMsgCupom("", "");
    mudou();
    anunciar("Carrinho limpo.");
}

function descreverPedido() {
    const c = calcular();
    return c.itens === 0
        ? "O carrinho está vazio."
        : `${c.itens} ${c.itens === 1 ? "item" : "itens"} no pedido, total ${formatar(c.total)}.`;
}

function mudou() {
    salvar();
    renderizarCarrinho();
}

// ======================================================
// CUPOM
// ======================================================
function mostrarMsgCupom(texto, tipo) {
    $("msg-cupom").textContent = texto;
    $("msg-cupom").className = "msg " + tipo;
}

function aplicarCupom(evento) {
    evento.preventDefault();
    const codigo = $("cupom").value.trim().toUpperCase();

    if (codigo === "") {
        if (estado.cupom) {
            estado.cupom = null;
            mostrarMsgCupom("Cupom removido.", "ok");
            mudou();
        } else {
            mostrarMsgCupom("Digite o código do cupom.", "erro");
        }
        return;
    }

    if (CUPONS[codigo]) {
        estado.cupom = codigo;
        mostrarMsgCupom(`Cupom ${codigo} aplicado: ${Math.round(CUPONS[codigo] * 100)}% de desconto.`, "ok");
    } else {
        estado.cupom = null;
        mostrarMsgCupom("Cupom inválido. Confira o código e tente de novo.", "erro");
    }
    mudou();
}

// ======================================================
// FINALIZAR PEDIDO
// Sem servidor: o pedido vira um texto (copiado ou enviado pelo WhatsApp da loja).
// ======================================================
const dialogo = $("dialogo");

function abrirFinalizar() {
    const c = calcular();
    if (c.itens === 0) return;

    $("dialogo-resumo").textContent =
        `${c.itens} ${c.itens === 1 ? "item" : "itens"} · ${estado.modo} · Total ${formatar(c.total)}`;
    $("campo-endereco").hidden = estado.modo !== "Delivery";
    $("btn-enviar").textContent = LOJA.whatsapp ? "Enviar pelo WhatsApp" : "Copiar resumo";
    $("erro-form").textContent = "";
    $("nome").removeAttribute("aria-invalid");
    $("endereco").removeAttribute("aria-invalid");
    $("form-pedido").hidden = false;
    $("dialogo-pronto").hidden = true;

    dialogo.showModal();
    $("nome").focus();
}

function montarResumo(nome, endereco) {
    const c = calcular();
    const linhas = ["Pedido · Burger Buy", `Cliente: ${nome}`];
    linhas.push(estado.modo === "Delivery" ? `Delivery: ${endereco}` : "Retirada no local");
    linhas.push("", "Itens:");

    for (const [id, qtd] of Object.entries(estado.carrinho)) {
        const p = porId.get(id);
        linhas.push(`${qtd}x ${p.nome} — ${formatar(precoAtual(p) * qtd)}`);
    }

    linhas.push("", `Subtotal: ${formatar(c.subtotal)}`);
    if (c.entrega) linhas.push(`Entrega: ${formatar(c.entrega)}`);
    if (c.descontoEntrega) linhas.push(`Entrega grátis: − ${formatar(c.descontoEntrega)}`);
    if (c.descontoCupom) linhas.push(`Cupom ${estado.cupom}: − ${formatar(c.descontoCupom)}`);
    linhas.push(`Total: ${formatar(c.total)}`);
    // troca o espaço "colado" do R$ por um espaço comum (melhor para copiar e colar)
    return linhas.join("\n").replace(/\u00a0/g, " ");
}

async function enviarPedido(evento) {
    evento.preventDefault();
    const nome = $("nome").value.trim();
    const endereco = $("endereco").value.trim();

    $("nome").removeAttribute("aria-invalid");
    $("endereco").removeAttribute("aria-invalid");

    if (!nome) {
        $("nome").setAttribute("aria-invalid", "true");
        $("erro-form").textContent = "Informe seu nome para continuar.";
        $("nome").focus();
        return;
    }
    if (estado.modo === "Delivery" && !endereco) {
        $("endereco").setAttribute("aria-invalid", "true");
        $("erro-form").textContent = "Informe o endereço de entrega.";
        $("endereco").focus();
        return;
    }

    const resumo = montarResumo(nome, endereco);
    $("texto-resumo").value = resumo;
    let aviso;

    if (LOJA.whatsapp) {
        window.open(`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(resumo)}`, "_blank", "noopener");
        aviso = "Abrimos o WhatsApp com o seu pedido. Confirme o envio por lá.";
    } else {
        try {
            await navigator.clipboard.writeText(resumo);
            aviso = "Resumo copiado. Esta loja ainda não recebe pedidos pelo site: envie o texto abaixo para a hamburgueria.";
        } catch {
            aviso = "Esta loja ainda não recebe pedidos pelo site. Copie o texto abaixo e envie para a hamburgueria.";
        }
    }

    $("pronto-texto").textContent = aviso;
    $("form-pedido").hidden = true;
    $("dialogo-pronto").hidden = false;
    $("texto-resumo").focus();
}

// ======================================================
// SUPORTE (rodapé)
// ======================================================
function renderizarContato() {
    const lista = document.createElement("ul");
    const incluir = (rotulo, conteudo) => {
        const li = document.createElement("li");
        li.append(`${rotulo}: `, conteudo);
        lista.append(li);
    };
    const link = (href, texto) => {
        const a = document.createElement("a");
        a.href = href;
        a.textContent = texto;
        a.target = "_blank";
        a.rel = "noopener";
        return a;
    };

    if (LOJA.whatsapp) incluir("WhatsApp", link(`https://wa.me/${LOJA.whatsapp}`, "Falar com a loja"));
    if (LOJA.instagram) incluir("Instagram", link(`https://instagram.com/${LOJA.instagram}`, "@" + LOJA.instagram));
    if (LOJA.endereco) incluir("Endereço", LOJA.endereco);
    if (LOJA.horario) incluir("Horário", LOJA.horario);

    if (lista.children.length === 0) {
        $("contato").textContent = "Os canais de atendimento ainda não foram cadastrados.";
    } else {
        $("contato").append(lista);
    }
    $("aviso-prototipo").hidden = Boolean(LOJA.whatsapp);
}

// ======================================================
// EVENTOS
// ======================================================
$("categorias").addEventListener("click", e => {
    const btn = e.target.closest("[data-categoria]");
    if (!btn) return;
    estado.categoria = btn.dataset.categoria;
    renderizarCategorias();
    renderizarProdutos();
    renderizarCarrinho(); // atualiza o "x no pedido" dos itens novos
    // os botões foram redesenhados: devolve o foco ao que está ativo
    document.querySelector('[data-categoria][aria-pressed="true"]').focus();
});

// um listener para as duas listas (cardápio e promoções)
[$("lista-produtos"), $("lista-promocoes")].forEach(lista => {
    lista.addEventListener("click", e => {
        const btn = e.target.closest("[data-add]");
        if (btn) adicionar(btn.dataset.add);
    });
});

$("itens-carrinho").addEventListener("click", e => {
    const mais = e.target.closest("[data-mais]");
    const menos = e.target.closest("[data-menos]");
    if (!mais && !menos) return;

    const id = mais ? mais.dataset.mais : menos.dataset.menos;
    alterar(id, mais ? +1 : -1);

    // a lista é redesenhada: devolve o foco ao botão que a pessoa estava usando
    const lista = $("itens-carrinho");
    const mesmoBotao = lista.querySelector(mais ? `[data-mais="${id}"]` : `[data-menos="${id}"]`);
    (mesmoBotao || lista.querySelector("button") || $("cupom")).focus();
});

document.querySelectorAll("[data-modo]").forEach(btn => {
    btn.addEventListener("click", () => {
        estado.modo = btn.dataset.modo;
        mudou();
        anunciar(`${estado.modo} selecionado. ${descreverPedido()}`);
    });
});

$("form-cupom").addEventListener("submit", aplicarCupom);
$("limpar").addEventListener("click", limpar);
$("finalizar").addEventListener("click", abrirFinalizar);
$("form-pedido").addEventListener("submit", enviarPedido);

dialogo.addEventListener("click", e => {
    if (e.target === dialogo) dialogo.close(); // clique fora da janela
    if (e.target.closest("[data-fechar]")) dialogo.close();
    if (e.target.closest("[data-novo]")) { limpar(); dialogo.close(); }
});

// esconde a barra flutuante enquanto o carrinho de verdade está na tela
const barraCarrinho = $("barra-carrinho");
new IntersectionObserver(([entrada]) => {
    barraCarrinho.hidden = entrada.isIntersecting;
}).observe($("carrinho"));

// ======================================================
// INÍCIO
// ======================================================
validarConfiguracao();
carregar();

$("hero-icone").innerHTML = icone("classico");
$("selo-entrega").hidden = !ENTREGA_GRATIS;
if (estado.cupom) {
    $("cupom").value = estado.cupom;
    mostrarMsgCupom(`Cupom ${estado.cupom} aplicado: ${Math.round(CUPONS[estado.cupom] * 100)}% de desconto.`, "ok");
}

renderizarContato();
renderizarPromocoes();
renderizarCategorias();
renderizarProdutos();
renderizarCarrinho();
