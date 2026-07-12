function SearchBar({ value, onChange }) {
  return (
    <input
      className="products__search"
      type="text"
      placeholder="Search products…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search products"
    />
  );
}

export default SearchBar;
