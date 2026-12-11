// ======================================================
// BURGER BUY — DADOS E CONFIGURAÇÕES
// É aqui que você muda o cardápio, as promoções, as
// etiquetas, os cupons e as informações da loja.
// A lógica do site fica em script.js.
// ======================================================

// ---------- Informações da loja ----------
// Só o que for preenchido aparece no site (rodapé / Suporte).
// whatsapp: só números, com país e DDD. Ex.: "5511999999999"
// instagram: só o nome de usuário, sem @
// Com o whatsapp preenchido, "Finalizar pedido" abre a conversa
// com o pedido pronto. Sem ele, o pedido vira um texto para copiar.
const LOJA = {
    whatsapp: "",
    instagram: "",
    endereco: "",
    horario: ""
};

// ---------- Entrega ----------
const TAXA_ENTREGA = 6;
const ENTREGA_GRATIS = true; // true = a taxa aparece e é abatida como desconto

// ---------- Cupons ----------
// "CODIGO": desconto em fração (0.10 = 10%)
const CUPONS = { BURGER10: 0.10, BURGER20: 0.20 };

// ---------- Promoções ----------
// "id-do-produto": preço promocional
const PROMOCOES = {
    "classico": 19.90,
    "duplo-smash": 27.90,
    "batata": 12,
    "milkshake": 11
};

// ---------- Etiquetas ----------
// Lista de ids que recebem cada etiqueta.
// (a etiqueta "Promoção" aparece sozinha nos produtos de PROMOCOES)
const ETIQUETAS = {
    "mais-pedidos": ["classico", "cheddar-bacon", "batata"],
    "novidade": ["jalapeno", "brownie"]
};

const ROTULOS = {
    "promocao": "Promoção",
    "novidade": "Novidade",
    "mais-pedidos": "Mais pedidos"
};

// ---------- Produtos ----------
// descricao é opcional: se preencher, aparece abaixo do nome.
const produtos = [
    { id: "classico",       nome: "Clássico da Casa", preco: 24, categoria: "Hambúrgueres" },
    { id: "cheddar-bacon",  nome: "Cheddar Bacon",    preco: 29, categoria: "Hambúrgueres" },
    { id: "duplo-smash",    nome: "Duplo Smash",      preco: 32, categoria: "Hambúrgueres" },
    { id: "frango",         nome: "Frango Crocante",  preco: 27, categoria: "Hambúrgueres" },
    { id: "veggie",         nome: "Veggie Grelhado",  preco: 26, categoria: "Hambúrgueres" },
    { id: "jalapeno",       nome: "Picante Jalapeño", preco: 30, categoria: "Hambúrgueres" },
    { id: "combo-classico", nome: "Combo Clássico",   preco: 38, categoria: "Combos" },
    { id: "combo-duplo",    nome: "Combo Duplo",      preco: 46, categoria: "Combos" },
    { id: "batata",         nome: "Batata Frita",     preco: 16, categoria: "Porções" },
    { id: "onion-rings",    nome: "Onion Rings",      preco: 18, categoria: "Porções" },
    { id: "refri",          nome: "Refrigerante",     preco: 7,  categoria: "Bebidas" },
    { id: "suco",           nome: "Suco Natural",     preco: 9,  categoria: "Bebidas" },
    { id: "milkshake",      nome: "Milkshake",        preco: 15, categoria: "Sobremesas" },
    { id: "brownie",        nome: "Brownie",          preco: 12, categoria: "Sobremesas" }
];
