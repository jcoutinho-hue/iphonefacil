const PRODUCTS = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    price: 8999,
    installment: 749.92,
    storage: "256GB",
    color: "Tit&acirc;nio Natural",
    highlight: "Bateria para o dia",
    badge: "Mais procurado",
    condition: "Novo lacrado",
    description: "Modelo premium para quem busca c&acirc;mera forte, desempenho e acabamento sofisticado.",
    tags: ["mais-vendidos", "entrega-rapida", "parcelamento-12x", "modelos-premium"],
    gradientStart: "#1e293b",
    gradientEnd: "#475569"
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    price: 7999,
    installment: 666.58,
    storage: "256GB",
    color: "Tit&acirc;nio Azul",
    highlight: "C&acirc;mera Pro",
    badge: "Oferta premium",
    condition: "Novo lacrado",
    description: "&Oacute;tima op&ccedil;&atilde;o para quem quer desempenho de ponta em um tamanho mais compacto.",
    tags: ["mais-vendidos", "entrega-rapida", "parcelamento-12x", "modelos-premium"],
    gradientStart: "#0f172a",
    gradientEnd: "#2563eb"
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    price: 6299,
    installment: 524.92,
    storage: "128GB",
    color: "Rosa",
    highlight: "C&acirc;mera dupla",
    badge: "Melhor custo",
    condition: "Novo lacrado",
    description: "Equil&iacute;brio entre design atual, c&acirc;meras fortes e excelente fluidez para o dia a dia.",
    tags: ["mais-vendidos", "entrega-rapida", "parcelamento-12x", "modelos-premium"],
    gradientStart: "#f472b6",
    gradientEnd: "#fb7185"
  },
  {
    id: "iphone-14-plus",
    name: "iPhone 14 Plus",
    price: 5499,
    installment: 458.25,
    storage: "128GB",
    color: "Meia-Noite",
    highlight: "Tela grande",
    badge: "Bateria forte",
    condition: "Seminovo premium",
    description: "Tela ampla e bateria duradoura para quem gosta de consumir conte&uacute;do e trabalhar no celular.",
    tags: ["entrega-rapida", "parcelamento-12x", "modelos-premium"],
    gradientStart: "#111827",
    gradientEnd: "#374151"
  },
  {
    id: "iphone-13",
    name: "iPhone 13",
    price: 4299,
    installment: 358.25,
    storage: "128GB",
    color: "Estelar",
    highlight: "Face ID",
    badge: "Queridinho",
    condition: "Seminovo premium",
    description: "Modelo muito procurado por entregar desempenho forte com pre&ccedil;o mais acess&iacute;vel.",
    tags: ["mais-vendidos", "parcelamento-12x"],
    gradientStart: "#cbd5e1",
    gradientEnd: "#94a3b8"
  },
  {
    id: "iphone-se-3",
    name: "iPhone SE 3",
    price: 2799,
    installment: 233.25,
    storage: "64GB",
    color: "Vermelho",
    highlight: "Compacto",
    badge: "Entrada Apple",
    condition: "Seminovo premium",
    description: "Op&ccedil;&atilde;o de entrada para quem quer ecossistema Apple em um aparelho menor e direto.",
    tags: ["parcelamento-12x"],
    gradientStart: "#ef4444",
    gradientEnd: "#f97316"
  }
];

const CART_KEY = "iphonefacil-cart";
let activeStockFilter = "todos";

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function getProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}

function getDetailedCart() {
  return getCart()
    .map((item) => {
      const product = getProductById(item.id);

      if (!product) {
        return null;
      }

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

function updateCartCount() {
  const quantity = getCart().reduce((total, item) => total + item.quantity, 0);

  document.querySelectorAll("[data-cart-count]").forEach((counter) => {
    counter.textContent = quantity;
  });
}

function addToCart(productId) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);

  const product = getProductById(productId);
  if (product) {
    showToast(`${product.name} foi adicionado ao carrinho.`);
  }
}

function removeFromCart(productId) {
  const nextCart = getCart().filter((item) => item.id !== productId);
  saveCart(nextCart);
}

function changeQuantity(productId, change) {
  const cart = getCart();
  const target = cart.find((item) => item.id === productId);

  if (!target) {
    return;
  }

  target.quantity += change;

  if (target.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
}

function buildProductCard(product) {
  return `
    <article class="product-card">
      <a
        class="product-visual"
        href="pagamento.html?product=${product.id}"
        style="--phone-start: ${product.gradientStart}; --phone-end: ${product.gradientEnd};"
        aria-label="Comprar ${product.name}"
      >
        <span class="product-visual__badge">${product.badge}</span>
        <div class="product-visual__device"></div>
      </a>
      <div class="product-card__content">
        <div>
          <div class="product-card__header">
            <div>
              <a class="product-card__title" href="pagamento.html?product=${product.id}">
                ${product.name}
              </a>
              <p>${product.description}</p>
            </div>
          </div>
          <div class="product-card__specs">
            <span>${product.storage}</span>
            <span>${product.color}</span>
            <span>${product.highlight}</span>
          </div>
        </div>

        <div class="product-card__price">
          <div>
            <strong>${formatCurrency(product.price)}</strong>
            <span>${product.condition}</span>
          </div>
          <span>12x de ${formatCurrency(product.installment)} sem juros</span>
        </div>

        <div class="product-card__actions">
          <a class="button button--primary" href="pagamento.html?product=${product.id}">
            Comprar agora
          </a>
          <button class="button button--ghost" type="button" data-add-to-cart="${product.id}">
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedProducts() {
  const container = document.querySelector("[data-featured-products]");
  if (!container) {
    return;
  }

  container.innerHTML = PRODUCTS.slice(0, 3).map(buildProductCard).join("");
}

function renderStockProducts() {
  const container = document.querySelector("[data-stock-grid]");
  if (!container) {
    return;
  }

  const filteredProducts =
    activeStockFilter === "todos"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.tags.includes(activeStockFilter));

  container.innerHTML = filteredProducts.map(buildProductCard).join("");
}

function bindAddToCartButtons() {
  document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
    if (button.dataset.listenerBound === "true") {
      return;
    }

    button.dataset.listenerBound = "true";
    button.addEventListener("click", () => addToCart(button.dataset.addToCart));
  });
}

function setupStockFilters() {
  const filterButtons = document.querySelectorAll("[data-stock-filter]");

  if (!filterButtons.length) {
    return;
  }

  filterButtons.forEach((button) => {
    if (button.dataset.listenerBound === "true") {
      return;
    }

    button.dataset.listenerBound = "true";
    button.addEventListener("click", () => {
      const nextFilter = button.dataset.stockFilter;

      if (nextFilter === activeStockFilter) {
        return;
      }

      activeStockFilter = nextFilter;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton.dataset.stockFilter === activeStockFilter;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      renderStockProducts();
      bindAddToCartButtons();
    });
  });
}

function getCartTotals(items) {
  const subtotal = items.reduce((total, item) => total + item.subtotal, 0);
  const shipping = items.length ? 49.9 : 0;
  const total = subtotal + shipping;

  return { subtotal, shipping, total };
}

function buildInstallmentOptions(totalValue) {
  return Array.from({ length: 12 }, (_, index) => {
    const count = index + 1;
    const label =
      count === 1
        ? `1x de ${formatCurrency(totalValue)} &agrave; vista`
        : `${count}x de ${formatCurrency(totalValue / count)} sem juros`;
    const selected = count === 12 ? " selected" : "";

    return `<option value="${count}"${selected}>${label}</option>`;
  }).join("");
}

function renderCartPage() {
  const itemsContainer = document.querySelector("[data-cart-items]");
  const summaryContainer = document.querySelector("[data-cart-summary]");
  const emptyState = document.querySelector("[data-cart-empty]");

  if (!itemsContainer || !summaryContainer || !emptyState) {
    return;
  }

  const items = getDetailedCart();

  if (!items.length) {
    itemsContainer.innerHTML = "";
    emptyState.hidden = false;
    summaryContainer.innerHTML = `
      <h2>Resumo do pedido</h2>
      <p>Adicione produtos para visualizar subtotal, frete e condi&ccedil;&otilde;es de pagamento.</p>
    `;
    return;
  }

  emptyState.hidden = true;

  itemsContainer.innerHTML = items
    .map(
      (item) => `
        <article class="cart-item">
          <div
            class="cart-item__visual"
            style="--phone-start: ${item.gradientStart}; --phone-end: ${item.gradientEnd};"
            aria-hidden="true"
          ></div>
          <div class="cart-item__content">
            <div>
              <h3>${item.name}</h3>
              <div class="cart-item__meta">
                <span>${item.storage}</span>
                <span>${item.color}</span>
                <span>${item.condition}</span>
              </div>
            </div>

            <div class="cart-item__footer">
              <div class="quantity-control" aria-label="Quantidade">
                <button type="button" data-cart-action="decrease" data-product-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button type="button" data-cart-action="increase" data-product-id="${item.id}">+</button>
              </div>
              <strong>${formatCurrency(item.subtotal)}</strong>
            </div>

            <button class="remove-link" type="button" data-cart-action="remove" data-product-id="${item.id}">
              Remover item
            </button>
          </div>
        </article>
      `
    )
    .join("");

  const totals = getCartTotals(items);

  summaryContainer.innerHTML = `
    <h2>Resumo do pedido</h2>
    <ul class="summary-list">
      ${items
        .map(
          (item) => `
            <li>
              <span>${item.name} x${item.quantity}</span>
              <strong>${formatCurrency(item.subtotal)}</strong>
            </li>
          `
        )
        .join("")}
    </ul>

    <div class="summary-row">
      <span>Subtotal</span>
      <strong>${formatCurrency(totals.subtotal)}</strong>
    </div>
    <div class="summary-row">
      <span>Frete expresso</span>
      <strong>${formatCurrency(totals.shipping)}</strong>
    </div>
    <div class="summary-row summary-total">
      <span>Total</span>
      <strong>${formatCurrency(totals.total)}</strong>
    </div>

    <p class="checkout-note">Parcelamento dispon&iacute;vel em at&eacute; 12x e envio r&aacute;pido para todo o Brasil.</p>

    <div class="summary-card__actions">
      <a class="button button--primary button--full" href="pagamento.html?source=cart">
        Ir para a finaliza&ccedil;&atilde;o
      </a>
      <a class="button button--ghost button--full" href="estoque.html">Continuar comprando</a>
    </div>
  `;

  itemsContainer.addEventListener("click", handleCartActions, { once: true });
}

function handleCartActions(event) {
  const actionButton = event.target.closest("[data-cart-action]");
  if (!actionButton) {
    renderCartPage();
    return;
  }

  const { cartAction, productId } = actionButton.dataset;

  if (cartAction === "increase") {
    changeQuantity(productId, 1);
  }

  if (cartAction === "decrease") {
    changeQuantity(productId, -1);
  }

  if (cartAction === "remove") {
    removeFromCart(productId);
  }

  renderCartPage();
}

function getCheckoutItems() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("product");
  const source = params.get("source");

  if (productId) {
    const product = getProductById(productId);
    if (!product) {
      return { items: [], source: "product" };
    }

    return {
      items: [{ ...product, quantity: 1, subtotal: product.price }],
      source: "product"
    };
  }

  if (source === "cart") {
    return { items: getDetailedCart(), source: "cart" };
  }

  return { items: [], source: "cart" };
}

function renderPaymentExtra(method, totalValue) {
  if (method === "pix") {
    return `
      <div class="payment-extra">
        <strong>Pagamento via PIX</strong>
        <p>O c&oacute;digo de pagamento fica dispon&iacute;vel logo ap&oacute;s a confirma&ccedil;&atilde;o do pedido.</p>
      </div>
    `;
  }

  if (method === "boleto") {
    return `
      <div class="payment-extra">
        <strong>Pagamento via boleto</strong>
        <p>O boleto &eacute; gerado ap&oacute;s a confirma&ccedil;&atilde;o do pedido e pode levar at&eacute; 2 dias &uacute;teis para compensar.</p>
      </div>
    `;
  }

  return `
    <div class="field-grid field-grid--two">
      <div class="field">
        <label for="card-number">N&uacute;mero do cart&atilde;o</label>
        <input id="card-number" type="text" placeholder="0000 0000 0000 0000" />
      </div>
      <div class="field">
        <label for="card-name">Nome impresso</label>
        <input id="card-name" type="text" placeholder="Como est&aacute; no cart&atilde;o" />
      </div>
      <div class="field">
        <label for="card-date">Validade</label>
        <input id="card-date" type="text" placeholder="MM/AA" />
      </div>
      <div class="field">
        <label for="card-cvv">CVV</label>
        <input id="card-cvv" type="text" placeholder="123" />
      </div>
    </div>
    <div class="field">
      <label for="installments">Parcelamento</label>
      <select id="installments" name="installments">
        ${buildInstallmentOptions(totalValue)}
      </select>
    </div>
  `;
}

function renderCheckoutPage() {
  const root = document.querySelector("[data-checkout-root]");
  if (!root) {
    return;
  }

  const { items, source } = getCheckoutItems();

  if (!items.length) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Nenhum item selecionado para a finaliza&ccedil;&atilde;o.</h2>
        <p>Escolha um produto no estoque ou adicione itens ao carrinho para continuar.</p>
        <a class="button button--primary" href="estoque.html">Ir para o estoque</a>
      </div>
    `;
    return;
  }

  const totals = getCartTotals(items);

  root.innerHTML = `
    <div class="checkout-layout">
      <section class="checkout-form">
        <span class="eyebrow">Finaliza&ccedil;&atilde;o</span>
        <h2>Dados para entrega e pagamento</h2>
        <p class="checkout-note">
          Preencha os dados abaixo, escolha a forma de pagamento e confirme o seu pedido.
        </p>

        <form data-checkout-form>
          <div class="field-grid field-grid--two">
            <div class="field">
              <label for="full-name">Nome completo</label>
              <input id="full-name" type="text" placeholder="Seu nome" required />
            </div>
            <div class="field">
              <label for="email">E-mail</label>
              <input id="email" type="email" placeholder="voce@email.com" required />
            </div>
            <div class="field">
              <label for="phone">Telefone</label>
              <input id="phone" type="tel" placeholder="(11) 99999-9999" required />
            </div>
            <div class="field">
              <label for="cpf">CPF</label>
              <input id="cpf" type="text" placeholder="000.000.000-00" required />
            </div>
            <div class="field">
              <label for="zip-code">CEP</label>
              <input id="zip-code" type="text" placeholder="00000-000" required />
            </div>
            <div class="field">
              <label for="city">Cidade</label>
              <input id="city" type="text" placeholder="Sua cidade" required />
            </div>
          </div>

          <div class="field">
            <label for="address">Endere&ccedil;o</label>
            <input id="address" type="text" placeholder="Rua, n&uacute;mero e complemento" required />
          </div>

          <fieldset class="payment-methods">
            <legend>Forma de pagamento</legend>
            <div class="payment-options">
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="card" checked />
                <span>Cart&atilde;o de cr&eacute;dito</span>
              </label>
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="pix" />
                <span>PIX</span>
              </label>
              <label class="payment-option">
                <input type="radio" name="paymentMethod" value="boleto" />
                <span>Boleto banc&aacute;rio</span>
              </label>
            </div>
          </fieldset>

          <div data-payment-extra>
            ${renderPaymentExtra("card", totals.total)}
          </div>

          <button class="button button--primary button--full" type="submit">
            Finalizar pedido
          </button>
        </form>
      </section>

      <aside class="checkout-card">
        <span class="eyebrow">Resumo</span>
        <h2>${source === "product" ? "Compra direta" : "Itens do carrinho"}</h2>
        <div class="checkout-card__items">
          ${items
            .map(
              (item) => `
                <div class="checkout-item">
                  <div class="checkout-item__meta">
                    <strong>${item.name}</strong>
                    <span>${item.storage} &bull; ${item.color} &bull; qtd. ${item.quantity}</span>
                  </div>
                  <strong>${formatCurrency(item.subtotal)}</strong>
                </div>
              `
            )
            .join("")}
        </div>

        <ul class="summary-list">
          <li>
            <span>Subtotal</span>
            <strong>${formatCurrency(totals.subtotal)}</strong>
          </li>
          <li>
            <span>Frete expresso</span>
            <strong>${formatCurrency(totals.shipping)}</strong>
          </li>
          <li class="summary-total">
            <span>Total</span>
            <strong>${formatCurrency(totals.total)}</strong>
          </li>
        </ul>

        <p class="checkout-note">
          Ao concluir o pedido, um c&oacute;digo de confirma&ccedil;&atilde;o ser&aacute; gerado na tela para acompanhamento.
        </p>
      </aside>
    </div>
  `;

  const paymentInputs = root.querySelectorAll("input[name='paymentMethod']");
  const paymentExtraContainer = root.querySelector("[data-payment-extra]");
  const checkoutForm = root.querySelector("[data-checkout-form]");

  paymentInputs.forEach((input) => {
    input.addEventListener("change", () => {
      paymentExtraContainer.innerHTML = renderPaymentExtra(input.value, totals.total);
    });
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const orderCode = `IPF-${Math.floor(Math.random() * 900000 + 100000)}`;
    const buyerName = root.querySelector("#full-name").value || "Cliente";

    if (source === "cart") {
      localStorage.removeItem(CART_KEY);
      updateCartCount();
    }

    root.innerHTML = `
      <div class="checkout-form checkout-success">
        <div class="checkout-success__icon">&#10003;</div>
        <span class="eyebrow">Pedido confirmado</span>
        <h2>Pedido confirmado com sucesso, ${buyerName}.</h2>
        <p class="checkout-note">
          Seu c&oacute;digo do pedido &eacute; <strong>${orderCode}</strong>. Guarde essa informa&ccedil;&atilde;o para
          acompanhar a confirma&ccedil;&atilde;o e as pr&oacute;ximas etapas do atendimento.
        </p>
        <div class="checkout-success__actions">
          <a class="button button--primary" href="index.html">Voltar para a home</a>
          <a class="button button--ghost" href="estoque.html">Ver mais produtos</a>
        </div>
      </div>
    `;
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

window.addEventListener("storage", updateCartCount);

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderFeaturedProducts();
  renderStockProducts();
  setupStockFilters();
  bindAddToCartButtons();
  renderCartPage();
  renderCheckoutPage();
});
