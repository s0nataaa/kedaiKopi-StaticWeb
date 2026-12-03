export default function CategoryFilter({ categories, active, onSelect }) {
    return (
        <div className="category-filter">
        {categories.map((c) => (
            <button
            key={c}
            type="button"
            className={c === active ? "pill active" : "pill"}
            onClick={() => onSelect(c)}
            >
            {c}
            </button>
        ))}
        </div>
    );
}
