
export default function ItemList({ items, onSelect }) {
  return (
    <section>
      <h2>All Items</h2>

      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        <ul>
          {items.map((listedItem) => (
            <li key={listedItem.id}>
              <button
                type="button"
                onClick={() => onSelect(listedItem)}
              >
                {listedItem.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
