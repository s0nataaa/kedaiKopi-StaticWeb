import { rupiah } from "../rupiah";

export default function OrderSummary({ order, onReset }) {
    const { customer, items, total } = order;
    return (
        <section className="panel">
        <h2>Order Accepted, Thank you </h2>
        <p>Name: {customer.nama}</p>
        <p>Phone Number: {customer.hp}</p>
        <p>Order Type: {customer.metode}</p>
        {customer.catatan && <p>Notes: {customer.catatan}</p>}
        {items.map((i) => (
            <div className="cart-item" key={i.id}>
            <span>{i.name} x{i.qty}</span>
            <span>{rupiah(i.price * i.qty)}</span>
            </div>
        ))}
        <p className="total">Total: {rupiah(total)}</p>
        <button type="button" className="add-btn" onClick={onReset}>Order Again</button>
        </section>
    );
}
