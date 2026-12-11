# Burger Buy

Site de cardápio e pedidos em HTML, CSS e JavaScript puros. Funciona no GitHub Pages sem instalar nada.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura da página |
| `style.css` | Visual (cores, tipografia, layout, celular) |
| `dados.js` | **Cardápio, promoções, etiquetas, cupons, entrega e dados da loja** |
| `script.js` | Lógica: carrinho, cupom, totais, finalizar pedido |
| `icones.js` | Desenhos (SVG) de cada produto |
| `fonts/` | Fontes do site, hospedadas junto (não dependem de serviço externo) |
| `favicon.svg` | Ícone da aba do navegador |

Mantenha tudo na mesma pasta.

## O que você mexe no dia a dia (`dados.js`)

- **Promoções:** `PROMOCOES = { "id-do-produto": preço }`. Sem nenhuma, a área de promoções some.
- **Etiquetas:** `ETIQUETAS` (Mais pedidos e Novidade). "Promoção" aparece sozinha.
- **Entrega:** `TAXA_ENTREGA` e `ENTREGA_GRATIS`.
- **Cupons:** `CUPONS = { CODIGO: 0.10 }` (0.10 = 10%).
- **Loja:** `LOJA` (WhatsApp, Instagram, endereço, horário). Só o que for preenchido aparece em Suporte.
- **Produtos:** a lista `produtos`. O campo `descricao` é opcional.

Se você digitar um id que não existe, o console do navegador (F12) avisa.

## Pedidos

O site não tem servidor. Ao finalizar:
- com `LOJA.whatsapp` preenchido, abre o WhatsApp da loja com o pedido pronto;
- sem ele, o pedido vira um texto para copiar e enviar.

Pagamento online e recebimento automático de pedidos precisam de um serviço externo e não estão incluídos.
