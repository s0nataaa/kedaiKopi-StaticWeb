import { useState } from "react";

const COUNTRY_CODES = [
    { code: "+62", label: "ID +62" },
    { code: "+65", label: "SG +65" },
    { code: "+60", label: "MY +60" },
    { code: "+61", label: "AU +61" },
    { code: "+673", label: "BN +673" },
    { code: "+66", label: "TH +66" },
    { code: "+63", label: "PH +63" },
    { code: "+81", label: "JP +81" },
    { code: "+82", label: "KR +82" },
    { code: "+91", label: "IN +91" },
    { code: "+44", label: "GB +44" },
    { code: "+31", label: "NL +31" },
    { code: "+49", label: "DE +49" },
    { code: "+33", label: "FR +33" },
    { code: "+1", label: "US +1" },
];

export default function OrderForm({ cartEmpty, onSubmit }) {
    const [form, setForm] = useState({
        nama: "",
        countryCode: "+62",
        hp: "",
        metode: "Dine-in",
        catatan: "",
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handlePhoneChange = (e) => {
        const cleaned = e.target.value.replace(/[^\d\s-]/g, "");
        setForm({ ...form, hp: cleaned });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = {};
        const digits = form.hp.replace(/\D/g, "").replace(/^0+/, "");
        if (!form.nama.trim()) err.nama = "Please enter your name";
        if (!digits) {
            err.hp = "Please enter your phone number";
        } else if (digits.length < 6) {
            err.hp = "Please enter a valid phone number";
        }
        if (cartEmpty) err.cart = "Your cart is still empty";
        setErrors(err);
        if (Object.keys(err).length === 0) {
            onSubmit({
                ...form,
                hp: `${form.countryCode} ${digits}`,
            });
        }
    };

    return (
        <form className="panel" onSubmit={handleSubmit} noValidate>
        <h2>Your Details</h2>

        <label htmlFor="nama">Name</label>
        <input id="nama" name="nama" value={form.nama} onChange={handleChange} />
        {errors.nama && <p className="error">{errors.nama}</p>}

        <label htmlFor="hp">Phone Number</label>
        <div className="phone-input-group">
            <select
                id="countryCode"
                name="countryCode"
                className="phone-code-select"
                aria-label="Country code"
                value={form.countryCode}
                onChange={handleChange}
            >
                {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                        {c.label}
                    </option>
                ))}
            </select>
            <input
                id="hp"
                name="hp"
                type="tel"
                inputMode="numeric"
                placeholder="81234567890"
                value={form.hp}
                onChange={handlePhoneChange}
            />
        </div>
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
