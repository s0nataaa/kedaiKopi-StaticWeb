import { useState } from "react";

export default function OrderForm({ cartEmpty, onSubmit }) {
    const [form, setForm] = useState({ nama: "", hp: "", metode: "Dine-in", catatan: "" });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = {};
        if (!form.nama.trim()) err.nama = "Please enter your name";
        if (!form.hp.trim()) err.hp = "Please enter your phone number";
        if (cartEmpty) err.cart = "Your cart is still empty";
        setErrors(err);
        if (Object.keys(err).length === 0) onSubmit(form);
    };

    return (
        <form className="panel" onSubmit={handleSubmit} noValidate>
        <h2>Your Details</h2>

        <label htmlFor="nama">Name</label>
        <input id="nama" name="nama" value={form.nama} onChange={handleChange} />
        {errors.nama && <p className="error">{errors.nama}</p>}

        <label htmlFor="hp">Phone Number</label>
        <input id="hp" name="hp" type="tel" value={form.hp} onChange={handleChange} />
        {errors.hp && <p className="error">{errors.hp}</p>}

        <label htmlFor="metode">Order Type</label>
        <select id="metode" name="metode" value={form.metode} onChange={handleChange}>
            <option>Dine-in</option>
            <option>Take Away</option>
            <option>Delivery</option>
        </select>

        <label htmlFor="catatan">Notes (Optional)</label>
        <textarea id="catatan" name="catatan" rows="2" value={form.catatan} onChange={handleChange} />

        {errors.cart && <p className="error">{errors.cart}</p>}
        <button type="submit" className="add-btn">Place Order</button>
        </form>
    );
}
