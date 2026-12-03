import { useEffect, useState } from "react";
import CategoryFilter from "./components/CategoryFilter";
import MenuCard from "./components/MenuCard";
import Cart from "./components/Cart";
import OrderForm from "./components/OrderForm";
import OrderSummary from "./components/OrderSummary";

export default function App() {
    const [menu, setMenu] = useState([]);
    const [status, setStatus] = useState("loading");
    const [category, setCategory] = useState("Semua");
    const [cart, setCart] = useState([]);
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

    const submitOrder = (customer) => setOrder({ customer, items: cart, total });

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

            <aside className="order-side">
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
