
import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [itemCollection, setItemCollection] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  const [isFetchingItems, setIsFetchingItems] = useState(true);
  const [fetchError, setFetchError] = useState('');

  // Load the available items from the API
  useEffect(() => {
    async function loadItemCollection() {
      try {
        setIsFetchingItems(true);
        setFetchError('');

        const apiResponse = await fetch('/api/items');

        if (!apiResponse.ok) {
          throw new Error('Unable to retrieve items');
        }

        const receivedItems = await apiResponse.json();
        setItemCollection(receivedItems);

      } catch (requestError) {
        setFetchError(
          'Error: Failed to load items. Please try again.'
        );
      } finally {
        setIsFetchingItems(false);
      }
    }

    loadItemCollection();
  }, []);

  // Send a new item to the API
  async function submitNewItem(itemName) {
    const postResponse = await fetch('/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name: itemName })
    });

    if (!postResponse.ok) {
      throw new Error('Unable to add the new item');
    }

    const createdItem = await postResponse.json();

    // Retrieve the latest item collection
    const refreshResponse = await fetch('/api/items');

    if (!refreshResponse.ok) {
      throw new Error('Unable to refresh the item list');
    }

    const updatedCollection = await refreshResponse.json();

    // Keep the newly created item if the mock API
    // does not include it in the refreshed list
    setItemCollection((previousCollection) => {
      const mergedCollection = [
        ...updatedCollection,
        createdItem
      ];

      return mergedCollection.filter(
        (currentItem, position, allItems) =>
          allItems.findIndex(
            (otherItem) => otherItem.id === currentItem.id
          ) === position
      );
    });

    setActiveItem(null);
  }

  return (
    <main>
      <h1>Items</h1>

      {isFetchingItems && (
        <p role="status">Loading items...</p>
      )}

      {fetchError && (
        <p role="alert">{fetchError}</p>
      )}

      {!isFetchingItems && !fetchError && (
        <>
          <ItemList
            items={itemCollection}
            onSelect={setActiveItem}
          />

          {activeItem && (
            <ItemDetail
              item={activeItem}
              onBack={() => setActiveItem(null)}
            />
          )}
        </>
      )}

      <AddItemForm onAdd={submitNewItem} />
    </main>
  );
}
