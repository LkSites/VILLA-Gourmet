// Substitua pelo WhatsApp oficial da Villa Gourmet (DDI + DDD + Número)
const WHATSAPP_RESTAURANTE = "5555999999999";

// Cardápio Inicial
const cardapioInicial = [
    {
        id: 1,
        nome: "Villa Classic Burger",
        descricao: "Hambúrguer artesanal 180g na brasa, queijo cheddar duplo, alface americana, tomate e maionese da casa no pão brioche.",
        preco: 32.90,
        categoria: "burgers",
        imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        nome: "Villa Bacon & Gorgonzola",
        descricao: "Burger 200g, creme de gorgonzola artesanal, fatias crocantes de bacon defumado e cebola caramelizada.",
        preco: 38.90,
        categoria: "burgers",
        imagem: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        nome: "Xis Completo da Villa",
        descricao: "Pão prensado crocante, bife de filé ou coração, queijo, presunto, ovo, milho, ervilha, alface, tomate e maionese.",
        preco: 34.00,
        categoria: "lanches",
        imagem: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        nome: "Porção Batata Rústica com Cheddar & Bacon",
        descricao: "500g de batatas crocantes temperadas com alecrim, cobertas com cheddar cremoso e cubos de bacon.",
        preco: 36.00,
        categoria: "lanches",
        imagem: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        nome: "Growler Chope Pilsen Artesanal 1L",
        descricao: "Chope puro malte fresco e trincando, envasado na hora para levar ou receber em casa.",
        preco: 26.00,
        categoria: "chopes",
        imagem: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        nome: "Drink Gin Tônica Villa Citrus",
        descricao: "Gin premium, tônica, rodelas de laranja bahia, limão siciliano e especiarias aromáticas.",
        preco: 28.00,
        categoria: "chopes",
        imagem: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        nome: "Refrigerante Lata 350ml",
        descricao: "Coca-Cola, Coca Zero, Guaraná Antarctica ou Sprite bem gelados.",
        preco: 7.00,
        categoria: "bebidas",
        imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        nome: "Petit Gâteau com Sorvete",
        descricao: "Bolo quente de chocolate meio amargo com calda cremosa e bola de sorvete de creme.",
        preco: 24.90,
        categoria: "bebidas",
        imagem: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=600&q=80"
    }
];

let itensCardapio = JSON.parse(localStorage.getItem("villa_gourmet_menu")) || cardapioInicial;
let sacola = [];

// Renderiza os itens do cardápio
function renderizarCardapio(filtro = "todos") {
    const grid = document.getElementById("menu-grid");
    grid.innerHTML = "";

    const listaFiltrada = filtro === "todos"
        ? itensCardapio
        : itensCardapio.filter(item => item.categoria === filtro);

    listaFiltrada.forEach(item => {
        const card = document.createElement("div");
        card.className = "menu-card";
        card.innerHTML = `
            <div>
                <img src="${item.imagem}" alt="${item.nome}">
                <div class="menu-card-body">
                    <span class="menu-cat">${nomeCategoria(item.categoria)}</span>
                    <h3>${item.nome}</h3>
                    <p class="menu-desc">${item.descricao}</p>
                </div>
            </div>
            <div class="menu-card-footer">
                <span class="menu-price">R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
                <button class="add-btn" onclick="adicionarSacola(${item.id})">
                    <i class="fa-solid fa-plus"></i> Pedir
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function nomeCategoria(cat) {
    const mapa = {
        burgers: "Hambúrguer Artesanal",
        lanches: "Lancheria & Porções",
        chopes: "Choperia & Drinks",
        bebidas: "Bebidas & Sobremesas"
    };
    return mapa[cat] || cat;
}

// Filtro
function filtrarItens(categoria, botao) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    botao.classList.add("active");
    renderizarCardapio(categoria);
}

// Sacola / Carrinho
function toggleCart() {
    document.getElementById("cart-drawer").classList.toggle("active");
    document.getElementById("cart-overlay").classList.toggle("active");
}

function adicionarSacola(id) {
    const produto = itensCardapio.find(i => i.id === id);
    const existente = sacola.find(i => i.id === id);

    if (existente) {
        existente.qtd++;
    } else {
        sacola.push({ ...produto, qtd: 1 });
    }

    atualizarSacola();
    toggleCart();
}

function alterarQtd(id, delta) {
    const item = sacola.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        sacola = sacola.filter(i => i.id !== id);
    }
    atualizarSacola();
}

function atualizarSacola() {
    const lista = document.getElementById("cart-items");
    const badge = document.getElementById("cart-count");
    const totalEl = document.getElementById("cart-total-price");

    lista.innerHTML = "";
    let total = 0;
    let totalItens = 0;

    if (sacola.length === 0) {
        lista.innerHTML = "<p style='text-align:center; color:#888; margin-top:40px;'>Sua sacola está vazia.</p>";
    }

    sacola.forEach(item => {
        total += item.preco * item.qtd;
        totalItens += item.qtd;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div>
                <strong>${item.nome}</strong><br>
                <small style="color:#d4af37;">R$ ${(item.preco * item.qtd).toFixed(2).replace('.', ',')}</small>
            </div>
            <div class="qty-controls">
                <button onclick="alterarQtd(${item.id}, -1)">-</button>
                <span>${item.qtd}</span>
                <button onclick="alterarQtd(${item.id}, 1)">+</button>
            </div>
        `;
        lista.appendChild(row);
    });

    badge.textContent = totalItens;
    totalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function toggleAddressField() {
    const tipo = document.getElementById("delivery-type").value;
    const campoEndereco = document.getElementById("client-address");
    campoEndereco.style.display = tipo === "Retirada no Balcão" ? "none" : "block";
}

// Enviar Pedido via WhatsApp
function enviarPedidoWhatsApp() {
    if (sacola.length === 0) {
        alert("Adicione algum item do cardápio antes de finalizar!");
        return;
    }

    const nome = document.getElementById("client-name").value.trim();
    const tipoEntrega = document.getElementById("delivery-type").value;
    const endereco = document.getElementById("client-address").value.trim();
    const obs = document.getElementById("order-notes").value.trim();
    const pagamento = document.getElementById("payment-method").value;

    if (!nome) {
        alert("Por favor, informe seu nome.");
        return;
    }

    if (tipoEntrega === "Entrega (Delivery)" && !endereco) {
        alert("Por favor, informe o endereço de entrega.");
        return;
    }

    let msg = `*NOVO PEDIDO - VILLA GOURMET* 🍔🍺\n\n`;
    msg += `*Cliente:* ${nome}\n`;
    msg += `*Modalidade:* ${tipoEntrega}\n`;
    if (tipoEntrega === "Entrega (Delivery)") {
        msg += `*Endereço:* ${endereco}\n`;
    }
    msg += `*Pagamento:* ${pagamento}\n`;
    if (obs) {
        msg += `*Observações:* ${obs}\n`;
    }
    msg += `\n*Itens Escolhidos:*\n`;

    let total = 0;
    sacola.forEach(item => {
        const sub = item.preco * item.qtd;
        total += sub;
        msg += `• ${item.qtd}x ${item.nome} — R$ ${sub.toFixed(2).replace('.', ',')}\n`;
    });

    msg += `\n*TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*`;

    window.open(`https://wa.me/${WHATSAPP_RESTAURANTE}?text=${encodeURIComponent(msg)}`, "_blank");
}

// Reserva de Mesa via WhatsApp
document.getElementById("booking-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("res-nome").value;
    const pessoas = document.getElementById("res-pessoas").value;
    const data = document.getElementById("res-data").value.split("-").reverse().join("/");
    const hora = document.getElementById("res-hora").value;

    const msg = `Olá, *Villa Gourmet*! Gostaria de solicitar uma reserva de mesa:\n\n• *Nome:* ${nome}\n• *Pessoas:* ${pessoas}\n• *Data:* ${data}\n• *Horário:* ${hora}`;
    window.open(`https://wa.me/${WHATSAPP_RESTAURANTE}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Modal Admin (Adicionar novos itens)
function toggleAdminModal() {
    document.getElementById("admin-modal").classList.toggle("active");
}

document.getElementById("add-item-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const novoItem = {
        id: Date.now(),
        nome: document.getElementById("item-name").value,
        descricao: document.getElementById("item-desc").value,
        preco: parseFloat(document.getElementById("item-price").value),
        categoria: document.getElementById("item-category").value,
        imagem: document.getElementById("item-image").value
    };

    itensCardapio.push(novoItem);
    localStorage.setItem("villa_gourmet_menu", JSON.stringify(itensCardapio));

    renderizarCardapio();
    this.reset();
    toggleAdminModal();
    alert("Item adicionado ao cardápio com sucesso!");
});

// Inicialização
renderizarCardapio();
atualizarSacola();