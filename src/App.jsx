import { useEffect, useState } from "react";
import CategoryFilter from "./components/CategoryFilter";
import MenuCard from "./components/MenuCard";
import Cart from "./components/Cart";
import OrderForm from "./components/OrderForm";
import OrderSummary from "./components/OrderSummary";

const CART_STORAGE_KEY = "kkn_cart";

function loadSavedCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export default function App() {
    const [menu, setMenu] = useState([]);
    const [status, setStatus] = useState("loading");
    const [category, setCategory] = useState("Semua");
    const [cart, setCart] = useState(loadSavedCart);
    const [order, setOrder] = useState(null);

    useEffect(() => {
        fetch("/menu.json")
        .then((res) => res.json())
        .then((data) => {
            setMenu(data);
            setStatus("ok");
        })
        .catch(() => setStatus("error"));
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch {
            // ignore storage quota errors
        }
        window.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }));
    }, [cart]);

    useEffect(() => {
        const handleDrawerSync = (e) => {
            if (Array.isArray(e.detail)) {
                setCart(e.detail);
            }
        };
        const handleStorage = (e) => {
            if (e.key === CART_STORAGE_KEY) {
                setCart(loadSavedCart());
            }
        };
        window.addEventListener("cart:sync-from-drawer", handleDrawerSync);
        window.addEventListener("storage", handleStorage);
        return () => {
            window.removeEventListener("cart:sync-from-drawer", handleDrawerSync);
            window.removeEventListener("storage", handleStorage);
        };
    }, []);

    const categories = ["Semua", ...new Set(menu.map((m) => m.category))];
    const shown = category === "Semua" ? menu : menu.filter((m) => m.category === category);
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    const addToCart = (item) =>
        setCart((c) =>
        c.some((i) => i.id === item.id)
            ? c.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i))
            : [...c, { id: item.id, name: item.name, price: item.price, qty: 1 }]
        );

    const changeQty = (id, delta) =>
        setCart((c) =>
        c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );

    const generateOrderId = () => {
        let num;
        if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
            const buf = new Uint32Array(1);
            window.crypto.getRandomValues(buf);
            num = buf[0];
        } else {
            num = Math.floor(Math.random() * 0x100000000);
        }
        return "KKN-" + num.toString(16).toUpperCase().padStart(8, "0");
    };

    const submitOrder = (customer) => {
        setOrder({ id: generateOrderId(), customer, items: cart, total });
        setCart([]);
    };

    const reset = () => {
        setOrder(null);
        setCart([]);
    };

    return (
        <div className="menu-grid">
        <p className="menu-tagline">A TASTE OF NUSANTARA</p>
        <h1>Our Menu</h1>

        <div className="order-app">
            <div>
            <CategoryFilter categories={categories} active={category} onSelect={setCategory} />
            {status === "loading" && <p>Loading menu...</p>}
            {status === "error" && <p>Failed to load menu. Please refresh the page.</p>}
            <div className="menu-list">
                {shown.map((item) => (
                <MenuCard key={item.id} item={item} onAdd={addToCart} />
                ))}
            </div>
            </div>

            <aside id="order-section" className="order-side">
            {order ? (
                <OrderSummary order={order} onReset={reset} />
            ) : (
                <>
                <Cart items={cart} total={total} onChangeQty={changeQty} />
                <OrderForm cartEmpty={cart.length === 0} onSubmit={submitOrder} />
                </>
            )}
            </aside>
        </div>
        </div>
    );
}
