import { rupiah } from "../rupiah";

export default function Cart({ items, total, onChangeQty }) {
    return (
        <section className="panel">
        <h2>Shopping Cart</h2>
        {items.length === 0 ? (
            <p>Cart still empty...</p>
        ) : (
            <>
            {items.map((i) => (
                <div className="cart-item" key={i.id}>
                <div>
                    <strong>{i.name}</strong>
                    <div>{rupiah(i.price * i.qty)}</div>
                </div>
                <div className="qty">
                    <button type="button" onClick={() => onChangeQty(i.id, -1)}>-</button>
                    <span>{i.qty}</span>
                    <button type="button" onClick={() => onChangeQty(i.id, 1)}>+</button>
                    <button type="button" onClick={() => onChangeQty(i.id, -i.qty)}>Delete</button>
                </div>
                </div>
            ))}
            <p className="total">Total: {rupiah(total)}</p>
            </>
        )}
        </section>
    );
}
