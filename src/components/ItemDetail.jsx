
export default function ItemDetail({ item, onBack }) {
  if (!item) {
    return null;
  }

  const displayedPrice = Number(item.price).toFixed(2);

  return (
    <section>
      <h2>Item Details</h2>

      <p>
        <strong>Name:</strong> {item.name}
      </p>

      <p>Price: ${displayedPrice}</p>

      <p>
        <strong>ID:</strong> {item.id}
      </p>

      <button type="button" onClick={onBack}>
        Back to Items
      </button>
    </section>
  );
}
