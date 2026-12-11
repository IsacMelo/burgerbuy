// ======================================================
// ÍCONES EM SVG (no lugar dos emojis)
// Cada ícone é desenhado num quadrado de 80x80.
// ======================================================

// ---------- Camadas do hambúrguer ----------
// h = altura da camada | desenhar(y) = desenho a partir da posição y
const CAMADAS = {
    topo: {
        h: 22,
        desenhar: y => `
            <path d="M8 ${y + 22} Q8 ${y} 40 ${y} Q72 ${y} 72 ${y + 22} Z" fill="#D9873F"/>
            <g fill="#F4E8D5">
                <ellipse cx="28" cy="${y + 8}" rx="2.6" ry="1.4"/>
                <ellipse cx="40" cy="${y + 5}" rx="2.6" ry="1.4"/>
                <ellipse cx="52" cy="${y + 8}" rx="2.6" ry="1.4"/>
                <ellipse cx="34" cy="${y + 13}" rx="2.6" ry="1.4"/>
                <ellipse cx="47" cy="${y + 13}" rx="2.6" ry="1.4"/>
            </g>`
    },
    alface: {
        h: 7,
        desenhar: y => `<path d="M6 ${y + 4} Q12 ${y - 1} 18 ${y + 4} T30 ${y + 4} T42 ${y + 4} T54 ${y + 4} T66 ${y + 4} T74 ${y + 4} V${y + 8} H6 Z" fill="#6F9A3C"/>`
    },
    tomate: {
        h: 6,
        desenhar: y => `<rect x="8" y="${y}" width="64" height="6" rx="3" fill="#B8402F"/>`
    },
    queijo: {
        h: 5,
        desenhar: y => `<polygon points="8,${y} 72,${y} 72,${y + 4} 60,${y + 4} 56,${y + 10} 52,${y + 4} 8,${y + 4}" fill="#F2B84B"/>`
    },
    carne: {
        h: 11,
        desenhar: y => `<rect x="6" y="${y}" width="68" height="11" rx="5.5" fill="#5A2E1C"/>`
    },
    bacon: {
        h: 6,
        desenhar: y => `<path d="M8 ${y + 3} q6 -5 12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#A63A2B" stroke-width="5" stroke-linecap="round"/>`
    },
    empanado: {
        h: 12,
        desenhar: y => `
            <rect x="7" y="${y}" width="66" height="12" rx="6" fill="#D9A441"/>
            <g fill="#B9812A">
                <circle cx="24" cy="${y + 6}" r="1.4"/>
                <circle cx="40" cy="${y + 6}" r="1.4"/>
                <circle cx="56" cy="${y + 6}" r="1.4"/>
            </g>`
    },
    legume: {
        h: 11,
        desenhar: y => `
            <rect x="6" y="${y}" width="68" height="11" rx="5.5" fill="#6B7F3A"/>
            <g fill="#8A9E52">
                <circle cx="22" cy="${y + 5.5}" r="1.5"/>
                <circle cx="38" cy="${y + 5.5}" r="1.5"/>
                <circle cx="54" cy="${y + 5.5}" r="1.5"/>
            </g>`
    },
    jalapeno: {
        h: 5,
        desenhar: y => `
            <g fill="#4F7A2B">
                <ellipse cx="22" cy="${y + 2.5}" rx="7" ry="3"/>
                <ellipse cx="40" cy="${y + 2.5}" rx="7" ry="3"/>
                <ellipse cx="58" cy="${y + 2.5}" rx="7" ry="3"/>
            </g>`
    },
    base: {
        h: 10,
        desenhar: y => `<rect x="8" y="${y}" width="64" height="10" rx="5" fill="#C66A32"/>`
    }
};

// Recebe os nomes das camadas de CIMA para BAIXO e devolve o desenho
function hamburguer(nomes) {
    const total = nomes.reduce((soma, n) => soma + CAMADAS[n].h, 0) + (nomes.length - 1);
    let y = (80 - total) / 2 + 2;

    const posicoes = nomes.map(n => {
        const item = { n, y };
        y += CAMADAS[n].h + 1;
        return item;
    });

    // desenha de baixo para cima, pra camada de cima ficar por cima.
    // --i = ordem da camada (0 = base); o CSS usa isso pra animar a montagem
    return posicoes.reverse()
        .map((p, i) => `<g class="camada" style="--i:${i}">${CAMADAS[p.n].desenhar(p.y)}</g>`)
        .join("");
}

// ---------- Outros itens ----------
function batata() {
    return `
        <g fill="#F2C14E">
            <rect x="22" y="14" width="7" height="42" rx="2"/>
            <rect x="30" y="20" width="7" height="36" rx="2"/>
            <rect x="38" y="10" width="7" height="46" rx="2"/>
            <rect x="46" y="18" width="7" height="38" rx="2"/>
            <rect x="54" y="16" width="7" height="40" rx="2"/>
        </g>
        <path d="M18 38 L22 72 H58 L62 38 Z" fill="#8C3425"/>
        <rect x="16" y="35" width="48" height="5" rx="2" fill="#A0422F"/>
        <path d="M20.5 50 H59.5 L58.8 58 H21.2 Z" fill="#F4E8D5"/>`;
}

function onionRings() {
    const aneis = [[28, 48], [52, 48], [40, 28]];
    return aneis.map(([cx, cy]) => `
        <circle cx="${cx}" cy="${cy}" r="13" fill="none" stroke="#D9A441" stroke-width="8"/>
        <circle cx="${cx}" cy="${cy}" r="13" fill="none" stroke="#B9812A" stroke-width="1.5" stroke-dasharray="3 4"/>`).join("");
}

function refrigerante() {
    return `
        <path d="M44 17 L48 5 H58" fill="none" stroke="#171717" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M22 24 H58 L54 74 H26 Z" fill="#8C3425"/>
        <path d="M24 40 H56 L55 56 H25 Z" fill="#F4E8D5"/>
        <rect x="19" y="17" width="42" height="8" rx="3" fill="#171717"/>`;
}

function suco() {
    return `
        <path d="M22 22 H58 L54 74 H26 Z" fill="#FFF3DC" stroke="#C9B79A" stroke-width="2"/>
        <path d="M23 34 H57 L54 74 H26 Z" fill="#F2A33A"/>
        <circle cx="58" cy="22" r="10" fill="#C66A32"/>
        <circle cx="58" cy="22" r="7" fill="#F2B84B"/>
        <path d="M58 15 V29 M51 22 H65 M53 17 L63 27 M63 17 L53 27" stroke="#C66A32" stroke-width="1.2"/>`;
}

function milkshake() {
    return `
        <path d="M24 36 H56 L52 74 H28 Z" fill="#F4E8D5" stroke="#C9B79A" stroke-width="2"/>
        <path d="M25.3 48 H54.7 L53.5 62 H26.5 Z" fill="#8C3425"/>
        <path d="M22 36 Q22 22 40 22 Q58 22 58 36 Z" fill="#FFFFFF" stroke="#C9B79A" stroke-width="2"/>
        <path d="M40 13 Q42 7 47 6" fill="none" stroke="#5A2E1C" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="40" cy="18" r="5" fill="#B3261E"/>`;
}

function brownie() {
    return `
        <rect x="12" y="44" width="48" height="24" rx="2" fill="#4A2415"/>
        <path d="M60 44 L70 30 V54 L60 68 Z" fill="#3A1C10"/>
        <path d="M12 44 L22 30 H70 L60 44 Z" fill="#7A4326"/>
        <path d="M26 37 q5 -4 10 0 t10 0 t10 0" fill="none" stroke="#F4E8D5" stroke-width="2.5" stroke-linecap="round"/>
        <g fill="#3A1C10">
            <circle cx="22" cy="52" r="1.6"/>
            <circle cx="36" cy="58" r="1.6"/>
            <circle cx="48" cy="52" r="1.6"/>
            <circle cx="28" cy="63" r="1.6"/>
        </g>`;
}

function combo(camadas) {
    return `
        <g transform="translate(-3 12) scale(.6)">${hamburguer(camadas)}</g>
        <g transform="translate(36 16) scale(.6)">${batata()}</g>`;
}

// ---------- Ícone de cada produto (pelo id) ----------
const DESENHOS = {
    "classico":      () => hamburguer(["topo", "alface", "tomate", "queijo", "carne", "base"]),
    "cheddar-bacon": () => hamburguer(["topo", "queijo", "bacon", "carne", "base"]),
    "duplo-smash":   () => hamburguer(["topo", "queijo", "carne", "queijo", "carne", "base"]),
    "frango":        () => hamburguer(["topo", "alface", "tomate", "empanado", "base"]),
    "veggie":        () => hamburguer(["topo", "alface", "tomate", "legume", "base"]),
    "jalapeno":      () => hamburguer(["topo", "jalapeno", "queijo", "carne", "base"]),
    "combo-classico": () => combo(["topo", "alface", "queijo", "carne", "base"]),
    "combo-duplo":    () => combo(["topo", "queijo", "carne", "queijo", "carne", "base"]),
    "batata":        batata,
    "onion-rings":   onionRings,
    "refri":         refrigerante,
    "suco":          suco,
    "milkshake":     milkshake,
    "brownie":       brownie
};

// Devolve o <svg> pronto pra colocar no HTML
function icone(id) {
    const desenhar = DESENHOS[id] || DESENHOS["classico"];
    return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${desenhar()}</svg>`;
}
