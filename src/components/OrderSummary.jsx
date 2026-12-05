import { rupiah } from "../rupiah";

export default function OrderSummary({ order, onReset }) {
    const { id, customer, items, total } = order;
    return (
        <section className="panel order-summary">
            <div className="order-summary-header">
                <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                <div>
                    <p className="order-summary-id">Order ID: <span>{id}</span></p>
                    <h2>Order Accepted, Thank you</h2>
                </div>
            </div>

            <div className="order-summary-details">
                <div className="order-summary-row">
                    <span>Name</span>
                    <strong>{customer.nama}</strong>
                </div>
                <div className="order-summary-row">
                    <span>Phone</span>
                    <strong>{customer.hp}</strong>
                </div>
                <div className="order-summary-row">
                    <span>Order Type</span>
                    <strong>{customer.metode}</strong>
                </div>
                {customer.catatan && (
                    <div className="order-summary-notes">
                        <span>Notes</span>
                        <p>{customer.catatan}</p>
                    </div>
                )}
            </div>

            <div className="order-summary-items">
                {items.map((i) => (
                    <div className="cart-item" key={i.id}>
                        <span>{i.name} x{i.qty}</span>
                        <span>{rupiah(i.price * i.qty)}</span>
                    </div>
                ))}
            </div>

            <div className="order-summary-total">
                <span>Total</span>
                <strong>{rupiah(total)}</strong>
            </div>

            <button type="button" className="add-btn order-summary-btn" onClick={onReset}>
                Order Again
            </button>
        </section>
    );
}
