import logo from "../../assets/images/logo.png";
import { rupiah } from "../rupiah";

export default function MenuCard({ item, onAdd }) {
    const fallback = (e) => {
        e.target.onerror = null;
        e.target.src = logo;
    };

    return (
        <div className={item.available ? "menu-card" : "menu-card soldout"}>
        <img className="menu-card-img" src={`/images/${item.image}`} alt={item.name} onError={fallback} />
        <div className="menu-card-info">
            <h2>{item.name}</h2>
            <p className="menu-card-desc">{item.description}</p>
            <p className="menu-card-price">{rupiah(item.price)}</p>
            <button
            type="button"
            className="add-btn"
            disabled={!item.available}
            onClick={() => onAdd(item)}
            >
            {item.available ? "+ Add" : "Out of Stock"}
            </button>
        </div>
        </div>
    );
}
