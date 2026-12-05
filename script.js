const header = document.querySelector(".site-header");

function updateHeaderOpacity() {
    if (!header) return;
    const scrollY = window.scrollY;
    const scrollThreshold = 600;

    let opacity = scrollY / scrollThreshold;

    if (opacity > 1) opacity = 1;
    if (opacity < 0) opacity = 0;

    header.style.setProperty("--header-opacity", opacity);
}

window.addEventListener("scroll", updateHeaderOpacity);
updateHeaderOpacity();

const mobileNavEl = document.getElementById("home-nav");
const mobileToggleIcon = document.querySelector(".nav-toggle i");

if (header && mobileNavEl) {
    mobileNavEl.addEventListener("show.bs.collapse", () => {
        header.classList.add("menu-open");
        if (mobileToggleIcon) {
            mobileToggleIcon.classList.replace("bi-list", "bi-x-lg");
        }
    });

    mobileNavEl.addEventListener("hidden.bs.collapse", () => {
        header.classList.remove("menu-open");
        if (mobileToggleIcon) {
            mobileToggleIcon.classList.replace("bi-x-lg", "bi-list");
        }
    });
}

const CART_STORAGE_KEY = "kkn_cart";

function getCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
        // ignore storage quota errors
    }
    window.dispatchEvent(new CustomEvent("cart:sync-from-drawer", { detail: cart }));
    updateCartBadges(cart);
    renderCartDrawer(cart);
}

function formatRupiah(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function updateCartBadges(cart) {
    const totalQty = cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    document.querySelectorAll("[data-cart-count]").forEach((badge) => {
        badge.textContent = String(totalQty);
        badge.hidden = totalQty === 0;
    });
}

let drawerBackdrop = null;
let drawerPanel = null;
let drawerBody = null;
let drawerFooter = null;

function ensureCartDrawer() {
    if (drawerPanel) return;

    drawerBackdrop = document.createElement("div");
    drawerBackdrop.className = "cart-drawer-backdrop";
    drawerBackdrop.addEventListener("click", closeCartDrawer);

    drawerPanel = document.createElement("aside");
    drawerPanel.className = "cart-drawer";
    drawerPanel.setAttribute("role", "dialog");
    drawerPanel.setAttribute("aria-modal", "true");
    drawerPanel.setAttribute("aria-label", "Shopping Cart");

    const drawerHeader = document.createElement("div");
    drawerHeader.className = "cart-drawer-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "cart-drawer-title";

    const titleIcon = document.createElement("i");
    titleIcon.className = "bi bi-cart3";
    titleIcon.setAttribute("aria-hidden", "true");

    const titleText = document.createElement("h2");
    titleText.textContent = "Your Cart";

    titleWrap.append(titleIcon, titleText);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "cart-drawer-close";
    closeBtn.setAttribute("aria-label", "Close Cart");
    const closeIcon = document.createElement("i");
    closeIcon.className = "bi bi-x-lg";
    closeBtn.appendChild(closeIcon);
    closeBtn.addEventListener("click", closeCartDrawer);

    drawerHeader.append(titleWrap, closeBtn);

    drawerBody = document.createElement("div");
    drawerBody.className = "cart-drawer-body";

    drawerFooter = document.createElement("div");
    drawerFooter.className = "cart-drawer-footer";

    drawerPanel.append(drawerHeader, drawerBody, drawerFooter);
    document.body.append(drawerBackdrop, drawerPanel);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawerPanel.classList.contains("open")) {
            closeCartDrawer();
        }
    });
}

function changeItemQty(id, delta) {
    const updated = getCart()
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0);
    saveCart(updated);
}

function renderCartDrawer(cart) {
    if (!drawerBody || !drawerFooter) return;

    drawerBody.replaceChildren();
    drawerFooter.replaceChildren();

    if (cart.length === 0) {
        const emptyBox = document.createElement("div");
        emptyBox.className = "cart-drawer-empty";

        const emptyIcon = document.createElement("i");
        emptyIcon.className = "bi bi-cup-hot";

        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "Your cart is still empty.";

        const browseLink = document.createElement("a");
        browseLink.href = "menu.html";
        browseLink.className = "cart-drawer-primary-btn";
        browseLink.textContent = "Browse Menu";

        emptyBox.append(emptyIcon, emptyMsg, browseLink);
        drawerBody.appendChild(emptyBox);
        return;
    }

    let total = 0;

    cart.forEach((item) => {
        const subtotal = item.price * item.qty;
        total += subtotal;

        const row = document.createElement("div");
        row.className = "cart-drawer-item";

        const info = document.createElement("div");
        info.className = "cart-drawer-item-info";

        const nameEl = document.createElement("strong");
        nameEl.textContent = item.name;

        const priceEl = document.createElement("span");
        priceEl.textContent = formatRupiah(subtotal);

        info.append(nameEl, priceEl);

        const controls = document.createElement("div");
        controls.className = "cart-drawer-qty";

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.textContent = "-";
        minusBtn.setAttribute("aria-label", `Decrease ${item.name}`);
        minusBtn.addEventListener("click", () => changeItemQty(item.id, -1));

        const qtyVal = document.createElement("span");
        qtyVal.textContent = String(item.qty);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.textContent = "+";
        plusBtn.setAttribute("aria-label", `Increase ${item.name}`);
        plusBtn.addEventListener("click", () => changeItemQty(item.id, 1));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "cart-drawer-remove";
        delBtn.setAttribute("aria-label", `Remove ${item.name}`);
        const trashIcon = document.createElement("i");
        trashIcon.className = "bi bi-trash";
        delBtn.appendChild(trashIcon);
        delBtn.addEventListener("click", () => changeItemQty(item.id, -item.qty));

        controls.append(minusBtn, qtyVal, plusBtn, delBtn);
        row.append(info, controls);
        drawerBody.appendChild(row);
    });

    const totalRow = document.createElement("div");
    totalRow.className = "cart-drawer-total";

    const totalLabel = document.createElement("span");
    totalLabel.textContent = "Total";

    const totalValue = document.createElement("strong");
    totalValue.textContent = formatRupiah(total);

    totalRow.append(totalLabel, totalValue);

    const actions = document.createElement("div");
    actions.className = "cart-drawer-actions";

    const checkoutBtn = document.createElement("button");
    checkoutBtn.type = "button";
    checkoutBtn.className = "cart-drawer-primary-btn";
    checkoutBtn.textContent = "Checkout";
    checkoutBtn.addEventListener("click", () => {
        closeCartDrawer();
        const orderSection = document.getElementById("order-section");
        if (orderSection) {
            orderSection.scrollIntoView({ behavior: "smooth" });
        } else {
            window.location.href = "menu.html#order-section";
        }
    });

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "cart-drawer-clear-btn";
    clearBtn.textContent = "Clear Cart";
    clearBtn.addEventListener("click", () => saveCart([]));

    actions.append(checkoutBtn, clearBtn);
    drawerFooter.append(totalRow, actions);
}

function openCartDrawer() {
    ensureCartDrawer();
    renderCartDrawer(getCart());
    drawerBackdrop.classList.add("open");
    drawerPanel.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
    if (!drawerPanel || !drawerBackdrop) return;
    drawerBackdrop.classList.remove("open");
    drawerPanel.classList.remove("open");
    document.body.style.overflow = "";
}

document.querySelectorAll("[data-cart-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const mobileNav = document.getElementById("home-nav");
        if (mobileNav && mobileNav.classList.contains("show") && window.bootstrap?.Collapse) {
            const instance = window.bootstrap.Collapse.getInstance(mobileNav);
            instance?.hide();
        }
        openCartDrawer();
    });
});

window.addEventListener("cart:updated", (e) => {
    const cart = Array.isArray(e.detail) ? e.detail : getCart();
    updateCartBadges(cart);
    if (drawerPanel?.classList.contains("open")) {
        renderCartDrawer(cart);
    }
});

window.addEventListener("storage", (e) => {
    if (e.key === CART_STORAGE_KEY) {
        const cart = getCart();
        updateCartBadges(cart);
        if (drawerPanel?.classList.contains("open")) {
            renderCartDrawer(cart);
        }
    }
});

updateCartBadges(getCart());